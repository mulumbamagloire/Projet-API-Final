import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getHello(): string {
return "Si le wifi est payant, ajoutes ?.jpg en fin d'url. Les images sont rarement redirigées";  }
}
