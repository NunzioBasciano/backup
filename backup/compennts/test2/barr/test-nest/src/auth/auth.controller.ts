import {
  Body,
  Controller,
  Delete,
  Param,
  Post,
  Req,
  UseGuards,
} from '@nestjs/common';
import { AuthCredentialsDto } from './dto/auth-credentials.dto';
import { AuthService } from './auth.service';
import { AuthGuard } from '@nestjs/passport';

@Controller('auth')
export class AuthController {
  constructor(private authService: AuthService) {}

  @Post('/signup')
  signup(@Body() authCredentialsDto: AuthCredentialsDto): Promise<void> {
    return this.authService.signUp(authCredentialsDto);
  }
  @Post('/signin')
  signIn(
    @Body() authCredentialsDto: AuthCredentialsDto,
  ): Promise<{ accessToken: string }> {
    return this.authService.signIn(authCredentialsDto);
  }
  @Delete('/:id')
  /*   @UseGuards(AuthGuard()) */ // Utilizzalo per proteggere una rotta col barer token
  deleteItem(@Param('id') id: string): Promise<void> {
    return this.authService.deleteUser(id);
  }
  /*   @Post('/test')
  @UseGuards(AuthGuard('jwt'))
  test(@Req() req): any {
    console.log('Rotta /test chiamata senza guard!');
    console.log(req);

    return { message: 'Questa è una risposta di test' };
  } */
}
