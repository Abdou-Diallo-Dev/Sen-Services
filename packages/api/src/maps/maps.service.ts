import { Injectable } from '@nestjs/common';

@Injectable()
export class MapsService {
  nearestProviders(userLat: number, userLng: number) {
    return {
      message: 'Intégration Google Maps API prévue en phase 3',
      userPosition: { lat: userLat, lng: userLng }
    };
  }
}
