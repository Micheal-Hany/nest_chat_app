import { Module } from '@nestjs/common';
 import {  MiddlewareConsumer } from '@nestjs/common';
 import { TypeOrmModule } from '@nestjs/typeorm';
import { JwtModule } from '@nestjs/jwt';
import { PassportModule } from '@nestjs/passport';
import { ThrottlerModule } from '@nestjs/throttler';

// Common imports
import { 
  ConfigService, 
  LoggerProvider, 
  JwtStrategy, 
  AuthGuard,
  RequestIdMiddleware,
  HealthModule 
} from '../common';
import { ConfigModule } from 'common/config/config.module';
 import { ConfigModule as defultConfigModule } from '@nestjs/config';

 

@Module({
  imports: [
    defultConfigModule.forRoot({
      isGlobal: true,  
    }),
 
    // Database
   TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => ({
        type: 'postgres',
        url: configService.getDatabaseUrl(),
        autoLoadEntities: true,
        synchronize: !configService.isProduction(),
        logging: configService.isDevelopment(),
  }),
}),


    // JWT
    JwtModule.registerAsync({
      global: true,
       imports: [ConfigModule],    
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => ({
        secret: configService.getJwtSecret(),
        signOptions: { expiresIn: configService.getJwtExpiresIn() },
      }),
    }),

    // Passport
    PassportModule,

    // Rate limiting
    ThrottlerModule.forRootAsync({
       imports: [ConfigModule],  
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => [
        {
          ttl: 60000, // 1 minute
          limit: configService.isDevelopment() ? 1000 : 100,
        },
      ],
    }),

    // Health checks
    HealthModule,

    // App modules
    // UsersModule,
    // AuthModule,
  ],
  providers: [
    ConfigService,
    LoggerProvider,
    JwtStrategy,
    {
      provide: 'APP_GUARD',
      useClass: AuthGuard,
    },
  ],
})
export class AppModule {
  configure(consumer: MiddlewareConsumer) {
    consumer.apply(RequestIdMiddleware).forRoutes('*');
  }
}