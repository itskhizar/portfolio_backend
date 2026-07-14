import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { DevStrategyService } from './dev-strategy.service';
import { DevStrategyController } from './dev-strategy.controller';
import { DevelopmentPhase } from './entities/development-phase.entity';
import { DevelopmentStep } from './entities/development-step.entity';
import { DevelopmentStrategy } from './entities/development-strategy.entity';

@Module({
  imports: [TypeOrmModule.forFeature([DevelopmentPhase, DevelopmentStep, DevelopmentStrategy])],
  controllers: [DevStrategyController],
  providers: [DevStrategyService],
  exports: [DevStrategyService],
})
export class DevStrategyModule {}
