import { Body, Controller, Get, Logger, Post, Request, UnauthorizedException } from '@nestjs/common';
import { register } from 'module';
import { RegistrationDto } from './dtos/registration_dto';
import { UsersService } from './users.service';

@Controller('users')
export class UsersController {
  logger = new Logger(UsersController.name);

    constructor(private userService: UsersService){

    }

  @Get('profile')
  async getProfile(@Request() req ):Promise<any>{
    const uid = req.user?.uid;
    console.log('Fetching profile for user:', uid);
    if (!uid) {
      throw new UnauthorizedException('Missing user id on request');
    }
    return await this.userService.getProfileByUid(uid);
  }

  // @Get("referrals")
  // async getReferrals(@Request() req): Promise<any> {
  //   const uid = req.user?.uid;
  //   console.log('Fetching referrals for user:', uid);
  //   if (!uid) {
  //     throw new UnauthorizedException('Missing user id on request');
  //   }
  //   return await this.userService.getDirectReferrals(uid);
  // }

  @Get('assets')
  async getAssets(@Request() req): Promise<any> {
    const uid = req.user?.uid;
    console.log('Fetching assets for user:', uid);
    if (!uid) {
      throw new UnauthorizedException('Missing user id on request');
    }
    return await this.userService.getAssets();
  }

}
