import { APP_INITIALIZER, NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule, provideClientHydration, withEventReplay } from '@angular/platform-browser';
import { provideHttpClient, withFetch } from '@angular/common/http';
import { firstValueFrom, switchMap } from 'rxjs';
import { TranslateService } from '@ngx-translate/core';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';

import { TranslateModule } from '@ngx-translate/core';
import { provideTranslateHttpLoader } from '@ngx-translate/http-loader';

import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { Header } from './components/header/header';
import { Footer } from './components/footer/footer';
import { QuoteForm } from './components/quote-form/quote-form';
import { DobSelect } from './components/dob-select/dob-select';
import { LegalPage } from './components/legal-page/legal-page';
import { FootUpper } from './components/foot-upper/foot-upper';
import { Home } from './pages/home/home';
import { Contact } from './pages/contact/contact';
import { InsuranceServices } from './pages/insurance-services/insurance-services';
import { About } from './pages/about/about';
import { Privacy } from './pages/privacy/privacy';
import { Terms } from './pages/terms/terms';
import { TestimonialSliderComponent } from './components/testimonial-slider/testimonial-slider';
import { StepIconComponent } from './components/step-icon/step-icon';
import { OfficeMap } from './components/office-map/office-map';
import { Careers } from './pages/careers/careers';
import { Thankyou } from './pages/thank-you/thank-you';
import { OurLocations } from './pages/our-locations/our-locations';
import { OfficeDetail } from './pages/office-detail/office-detail';
import { LocationDetail } from './pages/location-detail/location-detail';
import { GetAQuote } from './pages/get-a-quote/get-a-quote';
import { GetCustomQuote } from './pages/get-custom-quote/get-custom-quote';
import { GetAutoQuote } from './pages/get-auto-quote/get-auto-quote';
import { GetHomeQuote } from './pages/get-home-quote/get-home-quote';
import { GetCommercialQuote } from './pages/get-commercial-quote/get-commercial-quote';
import { GetLifeQuote } from './pages/get-life-quote/get-life-quote';
import { GetHealthQuote } from './pages/get-health-quote/get-health-quote';
import { GetSuretyQuote } from './pages/get-surety-quote/get-surety-quote';
import { ReactiveFormsModule } from '@angular/forms';
import { AutoInsurance } from './pages/auto-insurance/auto-insurance';
import { HomeInsurance } from './pages/home-insurance/home-insurance';
import { HomeownersHoustonTx } from './pages/home-insurance/houston-tx/houston-tx';
import { HomeownersSanAntonioTx } from './pages/home-insurance/san-antonio-tx/san-antonio-tx';
import { HomeownersDallasTx } from './pages/home-insurance/dallas-tx/dallas-tx';
import { HomeownersAustinTx } from './pages/home-insurance/austin-tx/austin-tx';
import { HomeownersFortWorthTx } from './pages/home-insurance/fort-worth-tx/fort-worth-tx';
import { HomeownersElPasoTx } from './pages/home-insurance/el-paso-tx/el-paso-tx';
import { HomeownersArlingtonTx } from './pages/home-insurance/arlington-tx/arlington-tx';
import { HomeownersCorpusChristiTx } from './pages/home-insurance/corpus-christi-tx/corpus-christi-tx';
import { HomeownersPlanoTx } from './pages/home-insurance/plano-tx/plano-tx';
import { HomeownersLubbockTx } from './pages/home-insurance/lubbock-tx/lubbock-tx';
import { HomeownersLaredoTx } from './pages/home-insurance/laredo-tx/laredo-tx';
import { HomeownersIrvingTx } from './pages/home-insurance/irving-tx/irving-tx';
import { HomeownersFriscoTx } from './pages/home-insurance/frisco-tx/frisco-tx';
import { HomeownersGarlandTx } from './pages/home-insurance/garland-tx/garland-tx';
import { HomeownersMckinneyTx } from './pages/home-insurance/mckinney-tx/mckinney-tx';
import { HomeownersAmarilloTx } from './pages/home-insurance/amarillo-tx/amarillo-tx';
import { HomeownersGrandPrairieTx } from './pages/home-insurance/grand-prairie-tx/grand-prairie-tx';
import { HomeownersBrownsvilleTx } from './pages/home-insurance/brownsville-tx/brownsville-tx';
import { HomeownersKilleenTx } from './pages/home-insurance/killeen-tx/killeen-tx';
import { HomeownersDentonTx } from './pages/home-insurance/denton-tx/denton-tx';
import { HomeownersPasadenaTx } from './pages/home-insurance/pasadena-tx/pasadena-tx';
import { HomeownersPasadenaTxEn } from './pages/home-insurance/pasadena-tx/pasadena-tx-en';
import { HomeownersMesquiteTx } from './pages/home-insurance/mesquite-tx/mesquite-tx';
import { HomeownersMesquiteTxEn } from './pages/home-insurance/mesquite-tx/mesquite-tx-en';
import { HomeownersMcallenTx } from './pages/home-insurance/mcallen-tx/mcallen-tx';
import { HomeownersMcallenTxEn } from './pages/home-insurance/mcallen-tx/mcallen-tx-en';
import { HomeownersWacoTx } from './pages/home-insurance/waco-tx/waco-tx';
import { HomeownersWacoTxEn } from './pages/home-insurance/waco-tx/waco-tx-en';
import { HomeownersMidlandTx } from './pages/home-insurance/midland-tx/midland-tx';
import { HomeownersMidlandTxEn } from './pages/home-insurance/midland-tx/midland-tx-en';
import { HomeownersCarrolltonTx } from './pages/home-insurance/carrollton-tx/carrollton-tx';
import { HomeownersCarrolltonTxEn } from './pages/home-insurance/carrollton-tx/carrollton-tx-en';
import { HomeownersLewisvilleTx } from './pages/home-insurance/lewisville-tx/lewisville-tx';
import { HomeownersLewisvilleTxEn } from './pages/home-insurance/lewisville-tx/lewisville-tx-en';
import { HomeownersAbileneTx } from './pages/home-insurance/abilene-tx/abilene-tx';
import { HomeownersAbileneTxEn } from './pages/home-insurance/abilene-tx/abilene-tx-en';
import { HomeownersRoundRockTx } from './pages/home-insurance/round-rock-tx/round-rock-tx';
import { HomeownersRoundRockTxEn } from './pages/home-insurance/round-rock-tx/round-rock-tx-en';
import { HomeownersPearlandTx } from './pages/home-insurance/pearland-tx/pearland-tx';
import { HomeownersPearlandTxEn } from './pages/home-insurance/pearland-tx/pearland-tx-en';
import { HomeownersCollegeStationTx } from './pages/home-insurance/college-station-tx/college-station-tx';
import { HomeownersTheWoodlandsTx } from './pages/home-insurance/the-woodlands-tx/the-woodlands-tx';
import { HomeownersRichardsonTx } from './pages/home-insurance/richardson-tx/richardson-tx';
import { HomeownersLeagueCityTx } from './pages/home-insurance/league-city-tx/league-city-tx';
import { HomeownersOdessaTx } from './pages/home-insurance/odessa-tx/odessa-tx';
import { HomeownersBeaumontTx } from './pages/home-insurance/beaumont-tx/beaumont-tx';
import { HomeownersAllenTx } from './pages/home-insurance/allen-tx/allen-tx';
import { HomeownersSugarLandTx } from './pages/home-insurance/sugar-land-tx/sugar-land-tx';
import { HomeownersTylerTx } from './pages/home-insurance/tyler-tx/tyler-tx';
import { HomeownersNewBraunfelsTx } from './pages/home-insurance/new-braunfels-tx/new-braunfels-tx';
import { HomeownersEdinburgTx } from './pages/home-insurance/edinburg-tx/edinburg-tx';
import { HomeownersWichitaFallsTx } from './pages/home-insurance/wichita-falls-tx/wichita-falls-tx';
import { HomeownersConroeTx } from './pages/home-insurance/conroe-tx/conroe-tx';
import { HomeownersSanAngeloTx } from './pages/home-insurance/san-angelo-tx/san-angelo-tx';
import { HomeownersAtascocitaTx } from './pages/home-insurance/atascocita-tx/atascocita-tx';
import { HomeownersTempleTx } from './pages/home-insurance/temple-tx/temple-tx';
import { HomeownersMissionTx } from './pages/home-insurance/mission-tx/mission-tx';
import { HomeownersBaytownTx } from './pages/home-insurance/baytown-tx/baytown-tx';
import { HomeownersBryanTx } from './pages/home-insurance/bryan-tx/bryan-tx';
import { HomeownersGeorgetownTx } from './pages/home-insurance/georgetown-tx/georgetown-tx';
import { CommercialInsurance } from './pages/commercial-insurance/commercial-insurance';
import { LifeInsurance } from './pages/life-insurance/life-insurance';
import { HealthInsurance } from './pages/health-insurance/health-insurance';
import { SuretyBondInsurance } from './pages/surety-bond-insurance/surety-bond-insurance';
import { CarInsurance } from './pages/auto-insurance/car-insurance/car-insurance';
import { MotorcycleInsurance } from './pages/auto-insurance/motor-insurance/motorcycle-insurance';
import { BoatInsurance } from './pages/auto-insurance/boat-insurance/boat-insurance';
import { RvInsurance } from './pages/auto-insurance/rv-insurance/rv-insurance';
import { ClassicCarInsurance } from './pages/auto-insurance/classic-car-insurance/classic-car-insurance';
import { Sr22Insurance } from './pages/auto-insurance/sr-22-insurance/sr-22-insurance';
import { AtvAndUtvInsurance } from './pages/auto-insurance/atv-utv-insurance/atv-utv-insurance';
import { TrailerInsurance } from './pages/auto-insurance/trailer-insurance/trailer-insurance';
import { MexicanCarInsurance } from './pages/auto-insurance/mexican-car-insurance/mexican-car-insurance';
import { RideshareInsurance } from './pages/auto-insurance/rideshare-insurance/rideshare-insurance';
import { RentersInsurance } from './pages/home-insurance/renters-insurance/renters-insurance';
import { CondoInsurance } from './pages/home-insurance/condo-insurance/condo-insurance';
import { ManufacturedMobileHomeInsurance } from './pages/home-insurance/manufactured-mobile-home-insurance/manufactured-mobile-home-insurance';
import { LandlordInsurance } from './pages/home-insurance/landlord-insurance/landlord-insurance';
import { EarthquakeInsurance } from './pages/home-insurance/earthquake-insurance/earthquake-insurance';
import { WindstormHailInsurance } from './pages/home-insurance/windstorm-hail-insurance/windstorm-hail-insurance';
import { FloodInsurance } from './pages/home-insurance/flood-insurance/flood-insurance';
import { ProfessionalLiabilityInsurance } from './pages/commercial-insurance/professional-liability-insurance/professional-liability-insurance';
import { GeneralLiabilityInsurance } from './pages/commercial-insurance/general-liability-insurance/general-liability-insurance';
import { WorkersCompensationInsurance } from './pages/commercial-insurance/workers-compensation-insurance/workers-compensation-insurance';
import { CommercialPropertyInsurance } from './pages/commercial-insurance/commercial-property-insurance/commercial-property-insurance';
import { CommercialAutoInsurance } from './pages/commercial-insurance/commercial-auto-insurance/commercial-auto-insurance';
import { BusinessOwnerInsurance } from './pages/commercial-insurance/business-owner-insurance/business-owner-insurance';
import { EmploymentPracticesLiabilityInsurance } from './pages/commercial-insurance/employment-practices-liability-insurance/employment-practices-liability-insurance';
import { CyberLiabilityInsurance } from './pages/commercial-insurance/cyber-liability-insurance/cyber-liability-insurance';
import { BuildersRiskInsurance } from './pages/commercial-insurance/builders-risk-insurance/builders-risk-insurance';
import { DirectorsOfficersLiabilityInsurance } from './pages/commercial-insurance/directors-officers-liability-insurance/directors-officers-liability-insurance';
import { InlandMarineInsurance } from './pages/commercial-insurance/inland-marine-insurance/inland-marine-insurance';
import { CommercialUmbrellaInsurance } from './pages/commercial-insurance/commercial-umbrella-insurance/commercial-umbrella-insurance';
import { UmbrellaInsurance } from './pages/umbrella-insurance/umbrella-insurance';
import { WholeLifeInsurance } from './pages/life-insurance/whole-life-insurance/whole-life-insurance';
import { UniversalLifeInsurance } from './pages/life-insurance/universal-life-insurance/universal-life-insurance';
import { FinalExpenseInsurance } from './pages/life-insurance/final-expense-insurance/final-expense-insurance';
import { TermLifeInsurance } from './pages/life-insurance/term-life-insurance/term-life-insurance';
import { GroupLifeInsurance } from './pages/life-insurance/group-life-insurance/group-life-insurance';
import { FamilyHealthInsurance } from './pages/health-insurance/family-health-insurance/family-health-insurance';
import { SmallBusinessHealthInsurance } from './pages/health-insurance/small-business-health-insurance/small-business-health-insurance';
import { MedicareSupplementInsurance } from './pages/health-insurance/medicare-supplement-insurance/medicare-supplement-insurance';
import { DentalVisionInsurance } from './pages/health-insurance/dental-vision-insurance/dental-vision-insurance';
import { ShortTermHealthInsurance } from './pages/health-insurance/short-term-health-insurance/short-term-health-insurance';
import { VariableLifeInsurance } from './pages/life-insurance/variable-life-insurance/variable-life-insurance';
import { IndividualHealthInsurance } from './pages/health-insurance/individual-health-insurance/individual-health-insurance';
import { EmployerGroupHealthInsurance } from './pages/health-insurance/employer-group-health-insurance/employer-group-health-insurance';
import { TravelHealthInsurance } from './pages/health-insurance/travel-health-insurance/travel-health-insurance';
import { AcaMarketplacePlansInsurance } from './pages/health-insurance/aca-marketplace-plans-insurance/aca-marketplace-plans-insurance';
import { PerformanceBondsPaymentBonds } from './pages/surety-bond-insurance/performance-bonds-payment-bonds/performance-bonds-payment-bonds';
import { BidBonds } from './pages/surety-bond-insurance/bid-bonds/bid-bonds';
import { ContractBonds } from './pages/surety-bond-insurance/contract-bonds/contract-bonds';
import { NotaryBonds } from './pages/surety-bond-insurance/notary-bonds/notary-bonds';
import { CommercialSuretyBonds } from './pages/surety-bond-insurance/commercial-surety-bonds/commercial-surety-bonds';
import { LicensePermitBonds } from './pages/surety-bond-insurance/license-permit-bonds/license-permit-bonds';
import { TitleInsurance } from './pages/additional_insurance/title-insurance/title-insurance';
import { TitleTransfer } from './pages/additional_insurance/title-transfer/title-transfer';
import { PetInsurance } from './pages/additional_insurance/pet-insurance/pet-insurance';
import { IdentityTheftProtection } from './pages/additional_insurance/identity-theft-protection/identity-theft-protection';
import { TranslateHtmlPipe } from './services/translate-html.pipe';
import { AsyncPipe } from '@angular/common';
import { PhoneFormatDirective } from './directives/phone-format.directive';
import { ChipNavigationDirective } from './directives/chip-navigation.directive';
import { BannerButtonNoRedirectDirective } from './directives/banner-button-no-redirect.directive';
import { AddressAutocompleteDirective } from './directives/address-autocomplete.directive';
import { SmoothDetailsDirective } from './directives/smooth-details.directive';
import { UrlSerializer } from '@angular/router';
import { TrailingSlashUrlSerializer } from './services/trailing-slash-url-serializer';
import { TrailingSlashRedirect } from './services/trailing-slash-redirect';
import { TitleStrategy } from '@angular/router';
import { SeoTitleStrategy } from './services/seo-title-strategy';
import { HoustonTx } from './pages/auto-insurance/houston-tx/houston-tx';
import { Language } from './services/language';
import { SanAntonioTx } from './pages/auto-insurance/san-antonio-tx/san-antonio-tx';
import { DallasTx } from './pages/auto-insurance/dallas-tx/dallas-tx';
import { AustinTx } from './pages/auto-insurance/austin-tx/austin-tx';
import { FortWorthTx } from './pages/auto-insurance/fort-worth-tx/fort-worth-tx';
import { ElPasoTx } from './pages/auto-insurance/el-paso-tx/el-paso-tx';
import { ArlingtonTx } from './pages/auto-insurance/arlington-tx/arlington-tx';
import { CorpusChristiTx } from './pages/auto-insurance/corpus-christi-tx/corpus-christi-tx';
import { PlanoTx } from './pages/auto-insurance/plano-tx/plano-tx';
import { LubbockTx } from './pages/auto-insurance/lubbock-tx/lubbock-tx';
import { LaredoTx } from './pages/auto-insurance/laredo-tx/laredo-tx';
import { IrvingTx } from './pages/auto-insurance/irving-tx/irving-tx';
import { GarlandTx } from './pages/auto-insurance/garland-tx/garland-tx';
import { FriscoTx } from './pages/auto-insurance/frisco-tx/frisco-tx';
import { MckinneyTx } from './pages/auto-insurance/mckinney-tx/mckinney-tx';
import { AmarilloTx } from './pages/auto-insurance/amarillo-tx/amarillo-tx';
import { GrandPrairieTx } from './pages/auto-insurance/grand-prairie-tx/grand-prairie-tx';
import { BrownsvilleTx } from './pages/auto-insurance/brownsville-tx/brownsville-tx';
import { KilleenTx } from './pages/auto-insurance/killeen-tx/killeen-tx';
import { PasadenaTx } from './pages/auto-insurance/pasadena-tx/pasadena-tx';
import { DentonTx } from './pages/auto-insurance/denton-tx/denton-tx';
import { MesquiteTx } from './pages/auto-insurance/mesquite-tx/mesquite-tx';
import { McallenTx } from './pages/auto-insurance/mcallen-tx/mcallen-tx';
import { LeagueCityTx } from './pages/auto-insurance/league-city-tx/league-city-tx';
import { SugarLandTx } from './pages/auto-insurance/sugar-land-tx/sugar-land-tx';
import { SanAngeloTx } from './pages/auto-insurance/san-angelo-tx/san-angelo-tx';
import { TempleTx } from './pages/auto-insurance/temple-tx/temple-tx';
import { BryanTx } from './pages/auto-insurance/bryan-tx/bryan-tx';
import { AtascocitaTx } from './pages/auto-insurance/atascocita-tx/atascocita-tx';
import { BeaumontTx } from './pages/auto-insurance/beaumont-tx/beaumont-tx';
import { WichitaFallsTx } from './pages/auto-insurance/wichita-falls-tx/wichita-falls-tx';
import { WacoTx } from './pages/auto-insurance/waco-tx/waco-tx';
import { MidlandTx } from './pages/auto-insurance/midland-tx/midland-tx';
import { CarrolltonTx } from './pages/auto-insurance/carrollton-tx/carrollton-tx';
import { LewisvilleTx } from './pages/auto-insurance/lewisville-tx/lewisville-tx';
import { AbileneTx } from './pages/auto-insurance/abilene-tx/abilene-tx';
import { RoundRockTx } from './pages/auto-insurance/round-rock-tx/round-rock-tx';
import { OdessaTx } from './pages/auto-insurance/odessa-tx/odessa-tx';
import { PearlandTx } from './pages/auto-insurance/pearland-tx/pearland-tx';
import { CollegeStationTx } from './pages/auto-insurance/college-station-tx/college-station-tx';
import { TheWoodlandsTx } from './pages/auto-insurance/the-woodlands-tx/the-woodlands-tx';
import { RichardsonTx } from './pages/auto-insurance/richardson-tx/richardson-tx';
import { AllenTx } from './pages/auto-insurance/allen-tx/allen-tx';
import { TylerTx } from './pages/auto-insurance/tyler-tx/tyler-tx';
import { NewBraunfelsTx } from './pages/auto-insurance/new-braunfels-tx/new-braunfels-tx';
import { EdinburgTx } from './pages/auto-insurance/edinburg-tx/edinburg-tx';
import { ConroeTx } from './pages/auto-insurance/conroe-tx/conroe-tx';
import { MissionTx } from './pages/auto-insurance/mission-tx/mission-tx';
import { GeorgetownTx } from './pages/auto-insurance/georgetown-tx/georgetown-tx';
import { BaytownTx } from './pages/auto-insurance/baytown-tx/baytown-tx';

export function initializeTranslations(
  translate: TranslateService,
  language: Language,
): () => Promise<unknown> {
  return () => {
    const lang = language.getLanguageFromUrl();
    translate.addLangs(language.availableLangs);
    translate.setDefaultLang('en');

    // Load English first so ngx-translate always has a real fallback instead
    // of rendering translation keys while the requested language is loading.
    return firstValueFrom(translate.use('en').pipe(switchMap(() => translate.use(lang))));
  };
}

@NgModule({
  declarations: [
    App,
    Header,
    Footer,
    QuoteForm,
    DobSelect,
    LegalPage,
    FootUpper,
    Home,
    Contact,
    InsuranceServices,
    About,
    Privacy,
    Careers,
    Terms,
    TestimonialSliderComponent,
    StepIconComponent,
    OfficeMap,
    Thankyou,
    OurLocations,
    LocationDetail,
    OfficeDetail,
    GetAQuote,
    GetCustomQuote,
    GetAutoQuote,
    GetHomeQuote,
    GetCommercialQuote,
    GetLifeQuote,
    GetHealthQuote,
    GetSuretyQuote,
    AutoInsurance,
    HomeInsurance,
    HomeownersHoustonTx,
    HomeownersSanAntonioTx,
    HomeownersDallasTx,
    HomeownersAustinTx,
    HomeownersFortWorthTx,
    HomeownersElPasoTx,
    HomeownersArlingtonTx,
    HomeownersCorpusChristiTx,
    HomeownersPlanoTx,
    HomeownersLubbockTx,
    HomeownersLaredoTx,
    HomeownersIrvingTx,
    HomeownersFriscoTx,
    HomeownersGarlandTx,
    HomeownersMckinneyTx,
    HomeownersAmarilloTx,
    HomeownersGrandPrairieTx,
    HomeownersBrownsvilleTx,
    HomeownersKilleenTx,
    HomeownersDentonTx,
    HomeownersPasadenaTx,
    HomeownersPasadenaTxEn,
    HomeownersMesquiteTx,
    HomeownersMesquiteTxEn,
    HomeownersMcallenTx,
    HomeownersMcallenTxEn,
    HomeownersWacoTx,
    HomeownersWacoTxEn,
    HomeownersMidlandTx,
    HomeownersMidlandTxEn,
    HomeownersCarrolltonTx,
    HomeownersCarrolltonTxEn,
    HomeownersLewisvilleTx,
    HomeownersLewisvilleTxEn,
    HomeownersAbileneTx,
    HomeownersAbileneTxEn,
    HomeownersRoundRockTx,
    HomeownersRoundRockTxEn,
    HomeownersPearlandTx,
    HomeownersPearlandTxEn,
    HomeownersCollegeStationTx,
    HomeownersTheWoodlandsTx,
    HomeownersRichardsonTx,
    HomeownersLeagueCityTx,
    HomeownersOdessaTx,
    HomeownersBeaumontTx,
    HomeownersAllenTx,
    HomeownersSugarLandTx,
    HomeownersTylerTx,
    HomeownersNewBraunfelsTx,
    HomeownersEdinburgTx,
    HomeownersWichitaFallsTx,
    HomeownersConroeTx,
    HomeownersSanAngeloTx,
    HomeownersAtascocitaTx,
    HomeownersTempleTx,
    HomeownersMissionTx,
    HomeownersBaytownTx,
    HomeownersBryanTx,
    HomeownersGeorgetownTx,
    CommercialInsurance,
    LifeInsurance,
    HealthInsurance,
    SuretyBondInsurance,
    CarInsurance,
    MotorcycleInsurance,
    BoatInsurance,
    RvInsurance,
    ClassicCarInsurance,
    Sr22Insurance,
    AtvAndUtvInsurance,
    TrailerInsurance,
    MexicanCarInsurance,
    RideshareInsurance,
    RentersInsurance,
    FloodInsurance,
    CondoInsurance,
    ManufacturedMobileHomeInsurance,
    LandlordInsurance,
    EarthquakeInsurance,
    WindstormHailInsurance,
    ProfessionalLiabilityInsurance,
    GeneralLiabilityInsurance,
    WorkersCompensationInsurance,
    CommercialPropertyInsurance,
    CommercialAutoInsurance,
    BusinessOwnerInsurance,
    EmploymentPracticesLiabilityInsurance,
    CyberLiabilityInsurance,
    BuildersRiskInsurance,
    DirectorsOfficersLiabilityInsurance,
    InlandMarineInsurance,
    CommercialUmbrellaInsurance,
    UmbrellaInsurance,
    WholeLifeInsurance,
    UniversalLifeInsurance,
    FinalExpenseInsurance,
    TermLifeInsurance,
    GroupLifeInsurance,
    FamilyHealthInsurance,
    SmallBusinessHealthInsurance,
    MedicareSupplementInsurance,
    ShortTermHealthInsurance,
    DentalVisionInsurance,
    VariableLifeInsurance,
    IndividualHealthInsurance,
    EmployerGroupHealthInsurance,
    TravelHealthInsurance,
    AcaMarketplacePlansInsurance,
    PerformanceBondsPaymentBonds,
    CommercialSuretyBonds,
    LicensePermitBonds,
    BidBonds,
    ContractBonds,
    NotaryBonds,
    TitleInsurance,
    TitleTransfer,
    PetInsurance,
    IdentityTheftProtection,
    HoustonTx,
    SanAntonioTx,
    DallasTx,
    AustinTx,
    FortWorthTx,
    ElPasoTx,
    ArlingtonTx,
    CorpusChristiTx,
    PlanoTx,
    LubbockTx,
    LaredoTx,
    IrvingTx,
    GarlandTx,
    FriscoTx,
    MckinneyTx,
    AmarilloTx,
    GrandPrairieTx,
    BrownsvilleTx,
    KilleenTx,
    PasadenaTx,
    DentonTx,
    MesquiteTx,
    McallenTx,
    AllenTx,
    TylerTx,
    NewBraunfelsTx,
    EdinburgTx,
    ConroeTx,
    MissionTx,
    GeorgetownTx,
    BaytownTx,
    LeagueCityTx,
    SugarLandTx,
    SanAngeloTx,
    TempleTx,
    BryanTx,
    AtascocitaTx,
    BeaumontTx,
    WichitaFallsTx,
    WacoTx,
    MidlandTx,
    CarrolltonTx,
    LewisvilleTx,
    AbileneTx,
    RoundRockTx,
    OdessaTx,
    PearlandTx,
    CollegeStationTx,
    TheWoodlandsTx,
    RichardsonTx,
    PhoneFormatDirective,
    ChipNavigationDirective,
    AddressAutocompleteDirective,
    BannerButtonNoRedirectDirective,
    SmoothDetailsDirective,
  ],
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    AppRoutingModule,
    ReactiveFormsModule,
    AsyncPipe,
    TranslateHtmlPipe,
    // ✅ Required for NgModule apps
    TranslateModule.forRoot({
      fallbackLang: 'en',
    }),
  ],
  providers: [
    provideHttpClient(withFetch()),
    provideBrowserGlobalErrorListeners(),
    provideClientHydration(withEventReplay()),
    { provide: UrlSerializer, useClass: TrailingSlashUrlSerializer },
    { provide: TitleStrategy, useClass: SeoTitleStrategy },
    {
      provide: APP_INITIALIZER,
      useFactory: initializeTranslations,
      deps: [TranslateService, Language],
      multi: true,
    },
    provideTranslateHttpLoader({
      prefix: '/assets/i18n/',
      suffix: '.json',
    }),
  ],
  bootstrap: [App],
})
export class AppModule {}
