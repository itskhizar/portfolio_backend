import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Profile } from './entities/profile.entity';
import { UpdateProfileDto } from './dto/update-profile.dto';

@Injectable()
export class ProfileService {
  constructor(
    @InjectRepository(Profile)
    private readonly profileRepository: Repository<Profile>,
  ) {}

  async getProfile(): Promise<Profile> {
    let profile = await this.profileRepository.findOne({ where: {} });
    if (!profile) {
      profile = this.profileRepository.create({
        full_name: 'Khizar',
        professional_title: 'Full-Stack Software Engineer',
        tagline: 'I build software products, not just websites.',
        bio: 'Specializing in architecting complex web ecosystems that blend high-performance backend infrastructure with intuitive, high-density frontend interfaces.',
        location: 'Mandian, Abbottabad, Pakistan',
        email_public: 'devworkspace3300@gmail.com',
        whatsapp_number: '923328912706',
        availability_status: 'available' as any,
      });
      await this.profileRepository.save(profile);
      return profile;
    }

    const needsUpdate =
      !profile.email_public ||
      !profile.whatsapp_number ||
      (profile.location || '').includes('Your City') ||
      (profile.full_name || '').includes('Your Full Name');

    if (needsUpdate) {
      profile.full_name = profile.full_name?.includes('Your Full Name') ? 'Khizar' : profile.full_name;
      profile.location = profile.location?.includes('Your City') ? 'Mandian, Abbottabad, Pakistan' : (profile.location || 'Mandian, Abbottabad, Pakistan');
      profile.email_public = profile.email_public || 'devworkspace3300@gmail.com';
      profile.whatsapp_number = profile.whatsapp_number || '923328912706';
      await this.profileRepository.save(profile);
    }

    return profile;
  }

  async updateProfile(updateDto: UpdateProfileDto): Promise<Profile> {
    const profile = await this.getProfile();
    Object.assign(profile, updateDto);
    return this.profileRepository.save(profile);
  }
}
