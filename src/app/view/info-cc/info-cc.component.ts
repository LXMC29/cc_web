import {
  AfterViewInit,
  Component,
  ElementRef,
  HostListener,
  OnDestroy,
  OnInit,
} from '@angular/core';

type Lang = 'vi' | 'en';
type Text = Record<Lang, string>;

interface Domain {
  icon: string;
  title: Text;
  text: Text;
  tags: string[];
  featured?: boolean;
}

interface Tech {
  name: string;
  src?: string;
}

const LANG_KEY = 'cc-lang';

const UI = {
  nav: {
    about: { vi: 'Giới thiệu', en: 'About' },
    skill: { vi: 'Kỹ năng', en: 'Skills' },
    domain: { vi: 'Lĩnh vực', en: 'Domains' },
    contact: { vi: 'Liên hệ', en: 'Contact' },
  },
  hello: { vi: 'Xin chào, mình là', en: "Hi, I'm" },
  role: { vi: 'Fullstack Developer', en: 'Fullstack Developer' },
  bio: {
    vi: 'Lập trình viên với {years}+ năm kinh nghiệm xây dựng hệ thống backend trên .NET — thiết kế API, tối ưu cơ sở dữ liệu, xử lý message queue, tích hợp real-time — phát triển giao diện với Angular, Vue và ứng dụng AI Workflow để tăng tốc độ và chất lượng phát triển.',
    en: 'Software developer with {years}+ years of experience building backend systems on .NET — API design, database tuning, message queues and real-time integrations — crafting frontends with Angular and Vue, and using AI workflows to ship faster with higher quality.',
  },
  available: { vi: 'Sẵn sàng cho cơ hội mới', en: 'Open to new opportunities' },
  ctaContact: { vi: 'Liên hệ với mình', en: 'Get in touch' },
  ctaDomain: { vi: 'Lĩnh vực đã làm', en: 'Domains I work in' },
  statYears: { vi: 'Năm kinh nghiệm', en: 'Years of experience' },
  statDomains: { vi: 'Nghiệp vụ đã triển khai', en: 'Business domains' },
  statTech: { vi: 'Công nghệ sử dụng', en: 'Technologies' },

  aboutEyebrow: { vi: 'Giới thiệu', en: 'About me' },
  aboutTitle: {
    vi: 'Xây dựng phần mềm vững chắc từ dữ liệu đến giao diện',
    en: 'Building solid software, from data to interface',
  },
  aboutText: {
    vi: 'Mình đã tham gia phát triển phần mềm cho nhiều lĩnh vực: E-Learning, LMS / LCMS, quản lý nhân sự (HRM), CRM, bảo hiểm và ngân hàng số với VCB Money. Mình thích những bài toán nghiệp vụ phức tạp, quan tâm đến hiệu năng, tính chính xác của dữ liệu và luôn hướng tới code rõ ràng, dễ bảo trì.',
    en: 'I have built software across many domains: E-Learning, LMS / LCMS, HRM, CRM, insurance and digital banking with VCB Money. I enjoy complex business problems, care about performance and data correctness, and aim for code that is clear and easy to maintain.',
  },
  focus: [
    {
      icon: '⚙️',
      title: { vi: 'Backend & API', en: 'Backend & APIs' },
      text: {
        vi: 'Thiết kế và tối ưu API với .NET Core, Worker Services, xử lý tác vụ nền.',
        en: 'Designing and optimizing APIs with .NET Core, Worker Services and background jobs.',
      },
    },
    {
      icon: '🗄️',
      title: { vi: 'Dữ liệu & Messaging', en: 'Data & Messaging' },
      text: {
        vi: 'Stored Procedure phức tạp trên SQL Server/Oracle, MongoDB, RabbitMQ, Kafka.',
        en: 'Complex stored procedures on SQL Server/Oracle, MongoDB, RabbitMQ and Kafka.',
      },
    },
    {
      icon: '🎨',
      title: { vi: 'Frontend', en: 'Frontend' },
      text: {
        vi: 'Xây dựng giao diện nghiệp vụ với Angular, Vue.js, TypeScript, HTML/SCSS.',
        en: 'Building business UIs with Angular, Vue.js, TypeScript and HTML/SCSS.',
      },
    },
    {
      icon: '🤖',
      title: { vi: 'AI & AI Workflow', en: 'AI & AI Workflows' },
      text: {
        vi: 'Ứng dụng AI vào quy trình phát triển và tích hợp LLM vào sản phẩm: tự động hoá, sinh code, review và xử lý dữ liệu.',
        en: 'Applying AI across the development workflow and integrating LLMs into products: automation, code generation, review and data processing.',
      },
    },
  ],

  skillEyebrow: { vi: 'Kỹ năng', en: 'Skills' },
  skillTitle: { vi: 'Công nghệ mình làm việc hằng ngày', en: 'Tools I work with every day' },

  domainEyebrow: { vi: 'Lĩnh vực', en: 'Domains' },
  domainTitle: {
    vi: 'Những lĩnh vực mình đã xây dựng sản phẩm',
    en: 'Industries I have built products for',
  },
  domainText: {
    vi: 'Từ giáo dục, nhân sự, chăm sóc khách hàng đến bảo hiểm và ngân hàng — mỗi lĩnh vực là một bộ nghiệp vụ riêng mà mình đã trực tiếp tham gia phát triển.',
    en: 'From education, HR and customer management to insurance and banking — each one a distinct set of business rules I have worked on hands-on.',
  },
  featured: { vi: 'Nổi bật', en: 'Highlight' },

  contactEyebrow: { vi: 'Liên hệ', en: 'Contact' },
  contactTitle: { vi: 'Cùng làm điều gì đó nhé!', en: "Let's build something together" },
  contactText: {
    vi: 'Bạn có dự án, cơ hội việc làm hay chỉ muốn trò chuyện? Cứ nhắn cho mình, mình sẽ phản hồi sớm nhất.',
    en: 'Have a project, a job opportunity or just want to chat? Send me a message and I will get back to you soon.',
  },
  phone: { vi: 'Điện thoại', en: 'Phone' },
  email: { vi: 'Email', en: 'Email' },
  location: { vi: 'Khu vực', en: 'Location' },
  locationValue: { vi: 'Việt Nam', en: 'Vietnam' },
  ctaCardTitle: { vi: 'Sẵn sàng cho dự án tiếp theo', en: 'Ready for the next project' },
  ctaCardText: {
    vi: 'Cách nhanh nhất để liên hệ với mình là nhắn Zalo hoặc gọi điện trực tiếp.',
    en: 'The fastest way to reach me is a Zalo message or a direct call.',
  },
  ctaZalo: { vi: 'Nhắn tin Zalo', en: 'Message on Zalo' },
  ctaCall: { vi: 'Gọi điện', en: 'Call me' },
  ctaCopy: { vi: 'Sao chép email', en: 'Copy email' },
  ctaCopied: { vi: 'Đã sao chép email', en: 'Email copied' },
  footer: { vi: 'Thiết kế & phát triển bởi ChienCo.', en: 'Designed & built by ChienCo.' },
};

@Component({
  selector: 'app-info-cc',
  imports: [],
  templateUrl: './info-cc.component.html',
  styleUrl: './info-cc.component.scss',
})
export class InfoCcComponent implements OnInit, AfterViewInit, OnDestroy {
  readonly ui = UI;
  readonly name = 'Lê Xuân Minh Chiến';
  readonly phone = '+84 866 990 209';
  readonly phoneHref = 'tel:+84866990209';
  readonly email = 'chiencodev@gmail.com';
  readonly year = new Date().getFullYear();
  readonly yearsOfExperience = 4;
  readonly domainCount = 10;

  lang: Lang = 'vi';
  isMenuOpen = false;
  isScrolled = false;
  activeSection = 'about';

  copied = false;

  private observer?: IntersectionObserver;

  readonly sections = ['about', 'skill', 'domain', 'contact'] as const;

  readonly skillGroups: { title: Text; items: Tech[] }[] = [
    {
      title: { vi: 'Backend', en: 'Backend' },
      items: [
        { name: 'C#', src: 'assets/images/BE/CSharp.png' },
        { name: '.NET Core / ASP.NET Core', src: 'assets/images/BE/dotnet.png' },
        { name: 'RESTful API', src: 'assets/images/icons/api.svg' },
        { name: 'Worker Services', src: 'assets/images/icons/worker.svg' },
        { name: 'Dapper', src: 'assets/images/icons/dapper.svg' },
        { name: 'Python', src: 'assets/images/BE/python.png' },
      ],
    },
    {
      title: { vi: 'Messaging & Real-time', en: 'Messaging & Real-time' },
      items: [
        { name: 'RabbitMQ', src: 'assets/images/BE/rabbitmq.png' },
        { name: 'Kafka', src: 'assets/images/BE/kafka.png' },
        { name: 'MassTransit', src: 'assets/images/icons/bus.svg' },
        { name: 'SignalR', src: 'assets/images/icons/signalr.svg' },
        { name: 'WebSocket', src: 'assets/images/icons/websocket.svg' },
      ],
    },
    {
      title: { vi: 'Frontend', en: 'Frontend' },
      items: [
        { name: 'Angular', src: 'assets/images/FE/angular.png' },
        { name: 'Vue.js', src: 'assets/images/icons/vue.svg' },
        { name: 'TypeScript', src: 'assets/images/icons/typescript.svg' },
        { name: 'JavaScript', src: 'assets/images/FE/js.png' },
        { name: 'HTML5 / CSS3 / SCSS', src: 'assets/images/FE/html5.png' },
      ],
    },
    {
      title: { vi: 'Cơ sở dữ liệu', en: 'Databases' },
      items: [
        { name: 'SQL Server', src: 'assets/images/SQL/sqlserver.png' },
        { name: 'Oracle', src: 'assets/images/SQL/oracle.png' },
        { name: 'MongoDB', src: 'assets/images/SQL/mongo.png' },
        { name: 'Redis', src: 'assets/images/SQL/redis.png' },
      ],
    },
    {
      title: { vi: 'DevOps & Hạ tầng', en: 'DevOps & Infrastructure' },
      items: [
        { name: 'CI/CD Pipelines', src: 'assets/images/icons/cicd.svg' },
        { name: 'Docker', src: 'assets/images/SQL/docker.webp' },
        { name: 'IIS', src: 'assets/images/icons/iis.svg' },
        { name: 'Git', src: 'assets/images/FE/git.png' },
      ],
    },
    {
      title: { vi: 'AI & AI Workflow', en: 'AI & AI Workflows' },
      items: [
        { name: 'AI Workflow & Automation', src: 'assets/images/icons/ai-workflow.svg' },
        { name: 'AI-assisted Development', src: 'assets/images/icons/ai-dev.svg' },
        { name: 'Harness Engineering', src: 'assets/images/icons/harness.svg' },
        { name: 'OpenAI / ChatGPT API', src: 'assets/images/icons/openai.svg' },
        { name: 'Deepgram Speech AI', src: 'assets/images/icons/speech.svg' },
      ],
    },
  ];

  readonly techCount = this.skillGroups.reduce((n, g) => n + g.items.length, 0);

  readonly socials = [
    {
      label: 'Facebook',
      href: 'https://www.facebook.com/lxmc29',
      icon: 'assets/images/Social/Facebook_Logo_(2019).png',
    },
    {
      label: 'Instagram',
      href: 'https://www.instagram.com/chiencone',
      icon: 'assets/images/Social/bieu-tuong-instagram_768467-672.png',
    },
    {
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/minh-chi%E1%BA%BFn-l%C3%AA-xu%C3%A2n-645418360',
      icon: 'assets/images/Social/LinkedIn_icon.svg.png',
    },
    {
      label: 'Zalo',
      href: 'https://zalo.me/0866990209',
      icon: 'assets/images/Social/Logo-zalo-png.png',
    },
    {
      label: 'Telegram',
      href: 'https://t.me/',
      icon: 'assets/images/Social/Telegram_alternative_logo.svg.png',
    },
  ];

  readonly domains: Domain[] = [
    {
      icon: '🏦',
      title: { vi: 'Ngân hàng số', en: 'Digital Banking' },
      text: {
        vi: 'Tham gia phát triển VCB Money — nền tảng ngân hàng số dành cho doanh nghiệp của Vietcombank, nơi đòi hỏi cao về bảo mật, độ chính xác và hiệu năng.',
        en: 'Worked on VCB Money — Vietcombank’s digital banking platform for businesses, where security, accuracy and performance are critical.',
      },
      tags: ['VCB Money', 'Vietcombank'],
      featured: true,
    },
    {
      icon: '🛡️',
      title: { vi: 'Bảo hiểm', en: 'Insurance' },
      text: {
        vi: 'Quản lý hợp đồng và bồi thường cho nhiều sản phẩm bảo hiểm, cùng các công cụ xử lý dữ liệu nội bộ.',
        en: 'Contract and claims management across multiple insurance products, plus internal data-processing tools.',
      },
      tags: ['VNI Insurance', 'Claims'],
    },
    {
      icon: '🤝',
      title: { vi: 'CRM', en: 'CRM' },
      text: {
        vi: 'Hệ thống quản lý quan hệ khách hàng: thông tin khách hàng, chăm sóc và theo dõi tương tác.',
        en: 'Customer relationship management: customer data, care workflows and interaction tracking.',
      },
      tags: ['CRM'],
    },
    {
      icon: '👥',
      title: { vi: 'Quản lý nhân sự (HRM)', en: 'Human Resources (HRM)' },
      text: {
        vi: 'Phần mềm nhân sự và chấm công, tích hợp thông báo real-time qua SignalR và OneSignal.',
        en: 'HR and time-attendance software with real-time notifications via SignalR and OneSignal.',
      },
      tags: ['Atlantic Group', 'Time & Attendance'],
    },
    {
      icon: '🎓',
      title: { vi: 'E-Learning', en: 'E-Learning' },
      text: {
        vi: 'Nền tảng học trực tuyến: xử lý âm thanh với FFmpeg, tích hợp AI (ChatGPT, Deepgram) và dịch vụ Azure, Google.',
        en: 'Online learning platform: audio processing with FFmpeg, AI integrations (ChatGPT, Deepgram), Azure and Google services.',
      },
      tags: ['Five Star E-Learning', 'AI'],
    },
    {
      icon: '📚',
      title: { vi: 'Hệ thống LMS / LCMS', en: 'LMS / LCMS' },
      text: {
        vi: 'Quản lý lớp học, học viên và nội dung bài giảng cho thị trường Nhật Bản và Hàn Quốc.',
        en: 'Managing classes, students and lecture content for the Japanese and Korean markets.',
      },
      tags: ['LMS', 'LCMS', 'Japan / Korea'],
    },
  ];

  constructor(private readonly host: ElementRef<HTMLElement>) {}

  t(text: Text): string {
    return text[this.lang];
  }

  get bio(): string {
    return this.t(UI.bio).replace('{years}', String(this.yearsOfExperience));
  }

  ngOnInit(): void {
    const saved = localStorage.getItem(LANG_KEY);
    if (saved === 'vi' || saved === 'en') {
      this.lang = saved;
    }
    document.documentElement.lang = this.lang;
  }

  ngAfterViewInit(): void {
    const blocks = this.host.nativeElement.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window)) {
      blocks.forEach((el) => el.classList.add('is-visible'));
      return;
    }
    this.observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            this.observer?.unobserve(entry.target);
          }
        }
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.12 },
    );
    blocks.forEach((el) => this.observer!.observe(el));
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
  }

  setLang(lang: Lang): void {
    this.lang = lang;
    localStorage.setItem(LANG_KEY, lang);
    document.documentElement.lang = lang;
  }

  toggleMenu(): void {
    this.isMenuOpen = !this.isMenuOpen;
  }

  scrollToSection(id: string): void {
    const el = document.getElementById(id);
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - 72;
      window.scrollTo({ top, behavior: 'smooth' });
    }
    this.isMenuOpen = false;
  }

  @HostListener('window:scroll')
  onWindowScroll(): void {
    this.isScrolled = window.scrollY > 12;
    const pos = window.scrollY + 160;
    for (const id of this.sections) {
      const el = document.getElementById(id);
      if (el && pos >= el.offsetTop && pos < el.offsetTop + el.offsetHeight) {
        this.activeSection = id;
        break;
      }
    }
  }

  async copyEmail(): Promise<void> {
    try {
      await navigator.clipboard.writeText(this.email);
    } catch {
      window.location.href = `mailto:${this.email}`;
      return;
    }
    this.copied = true;
    setTimeout(() => (this.copied = false), 2000);
  }
}
