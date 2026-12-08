import { Component } from '@angular/core';
import { HeaderComponent } from './components/header/header.component';
import { TrustedByComponent } from './components/trusted-by/trusted-by.component';
import { FeaturesComponent } from './components/features/features.component';
import { HowItWorksComponent } from './components/how-it-works/how-it-works.component';
import { DashboardPreviewComponent } from './components/dashboard-preview/dashboard-preview.component';
import { TestimonialsComponent } from './components/testimonials/testimonials.component';
import { PricingComponent } from './components/pricing/pricing.component';
import { CtaFormComponent } from './components/cta-form/cta-form.component';
import { FooterComponent } from './components/footer/footer.component';
import { HeroComponent } from './components/hero/hero.component';

@Component({
  selector: 'app-landing',
  standalone: true,
  imports: [
    HeaderComponent,
    HeroComponent,
    TrustedByComponent,
    FeaturesComponent,
    HowItWorksComponent,
    DashboardPreviewComponent,
    TestimonialsComponent,
    PricingComponent,
    CtaFormComponent,
    FooterComponent,
  ],
  templateUrl: './landing.component.html',
  styleUrl: './landing.component.scss',
})
export class LandingComponent {}
