import { Controller, Get } from '@nestjs/common';

@Controller('user')
export class UserController {
  // GET /user
  @Get()
  getUser() {
    return [
      { id: 1, name: 'John Doe' },
      { id: 2, name: 'tablawy' },
    ];
  }
}
