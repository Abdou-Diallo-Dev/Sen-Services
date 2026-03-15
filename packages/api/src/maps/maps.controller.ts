import { Controller, Get, Query } from '@nestjs/common';
import { MapsService } from './maps.service';

@Controller('maps')
export class MapsController {
  constructor(private readonly mapsService: MapsService) {}

  @Get('nearby-providers')
  nearby(@Query('lat') lat: string, @Query('lng') lng: string) {
    return this.mapsService.nearestProviders(Number(lat), Number(lng));
  }
}
