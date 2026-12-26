import { AfterViewInit, Component, ElementRef, HostListener, ViewChild } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-developer-mode',
  standalone: false,
  templateUrl: './developer-mode.component.html',
  styleUrls: ['./developer-mode.component.css']
})
export class DeveloperModeComponent implements AfterViewInit {
  command: string = '';
  output: string[] = [];
  activeTab: string = '';
  workspaceNeedsScroll = false;
  terminalOutputNeedsScroll = false;
  resultNeedsScroll = false;
  @ViewChild('workspaceScroll') private workspaceScroll?: ElementRef<HTMLElement>;
  @ViewChild('terminalOutput') private terminalOutput?: ElementRef<HTMLElement>;
  @ViewChild('resultPane') private resultPane?: ElementRef<HTMLElement>;
  private audio: HTMLAudioElement;
  private plays: number = 1;

  private sections: { [key: string]: string } = {
    home: 'Main dashboard and navigation area.',
    about: 'Information about Abongile Nyakatya and background.',
    education: 'Academic background and software development training.',
    experience: 'Current and previous professional experience.',
    projects: 'List of completed and ongoing projects.',
    skills: 'Technical skills and proficiencies.',
    contacts: 'Contact details and social links.',
    'contact-me': 'Direct contact form and communication area.',
    resume: 'Downloadable résumé document.',
  };

  constructor(private router: Router) {
    this.audio = new Audio('assets/me.mp3');
    this.audio.volume = 0.5;
  }

  ngAfterViewInit(): void {
    this.scheduleScrollHintUpdate();
  }

  @HostListener('window:resize')
  onWindowResize(): void {
    this.scheduleScrollHintUpdate();
  }

  updateScrollHints(): void {
    this.workspaceNeedsScroll = this.hasMoreContent(this.workspaceScroll?.nativeElement);
    this.terminalOutputNeedsScroll = this.hasMoreContent(this.terminalOutput?.nativeElement);
    this.resultNeedsScroll = this.hasMoreContent(this.resultPane?.nativeElement);
  }

  playSound(): void {
    this.audio.play();
  }

  executeCommand() {
    const input = this.command.trim();
    const [cmd, ...args] = input.split(' ');
    const command = cmd.toLowerCase();
    const arg = args.join(' ');

    if (!command) return;
    this.output.push(`$ ${input}`);

    switch (command) {
      case 'help':
        this.displayHelp();
        break;

      case 'ls':
        this.output.push(Object.keys(this.sections).join('   '));
        break;

      case 'cd':
        this.changeDirectory(arg);
        break;
      

      case 'cat':
        this.showDescription(arg);
        break;

      case 'clear':
        this.clearTerminal();
        break;

      case 'exit':
        this.output.push('Exiting Developer Mode...');
        setTimeout(() => this.closeDeveloperMode(), 1000);
        break;

      case 'pwd':
        this.output.push(`/developer/${this.activeTab || '~'}`);
        break;

      case 'echo':
        this.output.push(arg || '');
        break;

      case 'status':
        this.output.push('STATUS: OPEN TO WORK');
        this.output.push('Actively seeking full-time, graduate, junior, and software engineering roles.');
        this.output.push('Roles needed ASAP.');
        this.output.push('For opportunities, send an email with: mail');
        break;

      case 'mail':
        this.output.push('Opening a new Gmail tab...');
        window.open(
          'https://mail.google.com/mail/?view=cm&fs=1&to=abongiletheo00@gmail.com&su=Career%20Opportunity%20for%20Abongile%20Nyakatya&body=Hi%20Abongile%2C%0A%0AI%20would%20like%20to%20discuss%20a%20software%20engineering%20opportunity%20with%20you.%0A%0ACompany%20name%3A%20%0AJob%20title%3A%20%0AEmployment%20type%3A%20%0ALocation%20or%20remote%20arrangement%3A%20%0AKey%20responsibilities%3A%20%0AApplication%20deadline%3A%20%0A%0AKind%20regards%2C%0A',
          '_blank',
          'noopener,noreferrer'
        );
        break;

      default:
        this.output.push(`bash: ${command}: command not found. Please start with ls to list all sections then 'cd "[section name]"' to view .`);
        if (this.plays === 1) {
          this.playSound();
          this.plays++;
        }
        break;
    }

    this.command = '';
    this.scheduleScrollHintUpdate();
  }

  changeDirectory(tab: string) {
    if (!tab) {
      this.output.push('Usage: cd <section>');
      return;
    }

    const section = tab.toLowerCase();

    if (section === '..') {
      this.activeTab = '';
      this.output.push('Returned to home directory.');
      return;
    }

    if (this.sections[section]) {
      this.activeTab = section;
      this.output.push(`Changed directory to /${section}`);
      if (section === 'resume') {
        window.open(`${window.location.origin}${window.location.pathname}#/resume-view`, '_blank', 'noopener,noreferrer');
      }
    } else {
      this.output.push(`bash: cd: ${section}: No such directory`);
    }
  }

  showDescription(tab: string) {
    if (!tab) {
      this.output.push('Usage: cat <section>');
      return;
    }

    const section = tab.toLowerCase();
    if (this.sections[section]) {
      this.output.push(`--- ${section.toUpperCase()} ---`);
      this.output.push(this.sections[section]);
    } else {
      this.output.push(`cat: ${section}: No such file or directory`);
    }
  }

  displayHelp() {
    this.output.push('');
    this.output.push('Available commands:');
    this.output.push('ls                - List available sections');
    this.output.push('cd <section>      - Open a section (try education or experience)');
    this.output.push('cat <section>     - View info about a section');
    this.output.push('pwd               - Show current directory');
    this.output.push('echo <text>       - Print text to the terminal');
    this.output.push('status            - Show current job-search status');
    this.output.push('mail              - Write to Abongile in a new Gmail tab');
    this.output.push('clear             - Clear terminal screen');
    this.output.push('help              - Show this help message');
    this.output.push('exit              - Exit Developer Mode');
    this.output.push('');
  }

  clearTerminal() {
    this.output = [];
  }

  closeDeveloperMode(): void {
    window.close();

    window.setTimeout(() => {
      if (!window.closed) {
        if (window.history.length > 1) {
          window.history.back();
        } else {
          this.router.navigate(['/portfolio']);
        }
      }
    }, 100);
  }

  private hasMoreContent(element?: HTMLElement): boolean {
    return !!element
      && element.scrollHeight > element.clientHeight + 2
      && element.scrollTop + element.clientHeight < element.scrollHeight - 2;
  }

  private scheduleScrollHintUpdate(): void {
    setTimeout(() => this.updateScrollHints());
  }
}
