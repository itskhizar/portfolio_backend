import { Controller, Get, Res } from '@nestjs/common';
import { AppService } from './app.service';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  getHealth() {
    return this.appService.getHealth();
  }

  @Get('favicon.ico')
  getFavicon(@Res() res: any) {
    const svgFavicon = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
      <rect width="100" height="100" rx="22" fill="#0f172a"/>
      <path d="M30 22 H44 V42 L64 22 H82 L57 49 L84 78 H66 L44 55 V78 H30 Z" fill="#38bdf8" />
    </svg>`;
    res.setHeader('Content-Type', 'image/svg+xml');
    res.setHeader('Cache-Control', 'public, max-age=86400');
    return res.send(svgFavicon);
  }
}
