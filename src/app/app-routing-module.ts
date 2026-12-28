import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { Contact } from './pages/contact/contact';
import { InsuranceServices } from './pages/insurance-services/insurance-services';
import { About } from './pages/about/about';
import { Privacy } from './pages/privacy/privacy';
import { Terms } from './pages/terms/terms';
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
import path from 'path';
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
import { HoustonTx } from './pages/auto-insurance/houston-tx/houston-tx';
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

const routes: Routes = [
  { path: '', component: Home, pathMatch: 'full', data: { metaPage: 'home' } },
  { path: 'contact-us', component: Contact, data: { metaPage: 'contact' } },
  {
    path: 'insurance-services',
    component: InsuranceServices,
    data: { metaPage: 'insuranceServices' },
  },
  { path: 'about-us', component: About, data: { metaPage: 'about' } },
  { path: 'privacy-policy', component: Privacy, data: { metaPage: 'privacy' } },
  { path: 'terms-and-conditions', component: Terms, data: { metaPage: 'terms' } },
  { path: 'careers', component: Careers, data: { metaPage: 'careers' } },
  { path: 'umbrella-insurance', component: UmbrellaInsurance, data: { metaPage: 'umbrellaInsurance' } },
  { path: 'thank-you', component: Thankyou },
  { path: 'contact-us/thank-you', component: Thankyou, data: { thankType: 'contact' } },
  { path: 'careers/thank-you', component: Thankyou, data: { thankType: 'career' } },
  {
    path: 'our-locations',
    component: OurLocations,
    runGuardsAndResolvers: 'always',
    data: { metaPage: 'ourLocations' },
  },
  {
    path: 'our-locations/707-shotwell-st-a-houston-tx-77020',
    component: OfficeDetail,
    runGuardsAndResolvers: 'always',
    data: { metaPage: 'location_707-shotwell-st-a-houston-tx-77020' },
  },
  {
    path: 'our-locations/11503-southwest-fwy-b-houston-tx-77031',
    component: OfficeDetail,
    runGuardsAndResolvers: 'always',
    data: { metaPage: 'location_11503-southwest-fwy-b-houston-tx-77031' },
  },
  {
    path: 'our-locations/10547-s-post-oak-rd-houston-tx-77035',
    component: OfficeDetail,
    runGuardsAndResolvers: 'always',
    data: { metaPage: 'location_10547-s-post-oak-rd-houston-tx-77035' },
  },
  {
    path: 'our-locations/5712-antoine-dr-houston-tx-77091',
    component: OfficeDetail,
    runGuardsAndResolvers: 'always',
    data: { metaPage: 'location_5712-antoine-dr-houston-tx-77091' },
  },
  {
    path: 'our-locations/5206-airline-dr-g-houston-tx-77022',
    component: OfficeDetail,
    runGuardsAndResolvers: 'always',
    data: { metaPage: 'location_5206-airline-dr-g-houston-tx-77022' },
  },
  {
    path: 'our-locations/123-e-texas-ave-baytown-tx-77520',
    component: OfficeDetail,
    runGuardsAndResolvers: 'always',
    data: { metaPage: 'location_123-e-texas-ave-baytown-tx-77520' },
  },
  { path: 'our-locations/:id', component: LocationDetail, runGuardsAndResolvers: 'always' },
  { path: 'get-a-quote', component: GetAQuote, data: { metaPage: 'getAQuote' } },
  {
    path: 'request-a-custom-quote',
    component: GetCustomQuote,
    data: { metaPage: 'getCustomQuote' },
  },
  { path: 'auto-insurance/quote', component: GetAutoQuote, data: { metaPage: 'getAutoQuote' } },
  {
    path: 'homeowners-insurance/quote',
    component: GetHomeQuote,
    data: { metaPage: 'getHomeQuote' },
  },
  {
    path: 'commercial-insurance/quote',
    component: GetCommercialQuote,
    data: { metaPage: 'getCommercialQuote' },
  },
  { path: 'life-insurance/quote', component: GetLifeQuote, data: { metaPage: 'getLifeQuote' } },
  {
    path: 'health-insurance/quote',
    component: GetHealthQuote,
    data: { metaPage: 'getHealthQuote' },
  },
  { path: 'surety-bonds/quote', component: GetSuretyQuote, data: { metaPage: 'getSuretyQuote' } },
  { path: 'title-insurance', component: TitleInsurance, data: { metaPage: 'titleInsurance' } },
  { path: 'title-transfer', component: TitleTransfer, data: { metaPage: 'titleTransfer' } },
  { path: 'pet-insurance', component: PetInsurance, data: { metaPage: 'petInsurance' } },
  { path: 'identity-theft-protection', component: IdentityTheftProtection, data: { metaPage: 'identityTheftProtection' } },
  // { path: 'auto-insurance', component: AutoInsurance },
  // { path: 'homeowners-insurance', component: HomeInsurance },
  // { path: 'commercial-insurance', component: CommercialInsurance },

  {
    path: 'health-insurance',
    children: [
      { path: '', component: HealthInsurance, data: { metaPage: 'healthInsurance' } },
      {
        path: 'family-health-insurance',
        component: FamilyHealthInsurance,
        data: { metaPage: 'familyHealthInsurance' },
      },
      {
        path: 'small-business-group-insurance',
        component: SmallBusinessHealthInsurance,
        data: { metaPage: 'smallBusinessHealthInsurance' },
      },
      {
        path: 'medicare-supplement-medigap-insurance',
        component: MedicareSupplementInsurance,
        data: { metaPage: 'medicareSupplementInsurance' },
      },
      {
        path: 'dental-vision-insurance',
        component: DentalVisionInsurance,
        data: { metaPage: 'dentalVisionInsurance' },
      },
      {
        path: 'short-term-health-insurance',
        component: ShortTermHealthInsurance,
        data: { metaPage: 'shortTermHealthInsurance' },
      },
      {
        path: 'individual-health-insurance',
        component: IndividualHealthInsurance,
        data: { metaPage: 'individualHealthInsurance' },
      },
      {
        path: 'employer-group-health-insurance',
        component: EmployerGroupHealthInsurance,
        data: { metaPage: 'employerGroupHealthInsurance' },
      },
      {
        path: 'travel-health-insurance',
        component: TravelHealthInsurance,
        data: { metaPage: 'travelHealthInsurance' },
      },
      {
        path: 'aca-marketplace-plans',
        component: AcaMarketplacePlansInsurance,
        data: { metaPage: 'acaMarketplacePlans' },
      },
    ],
  },

  {
    path: 'surety-bonds',
    children: [
      { path: '', component: SuretyBondInsurance, data: { metaPage: 'suretyBonds' } },
      {
        path: 'contract-bonds/performance-payment-bonds',
        component: PerformanceBondsPaymentBonds,
        data: { metaPage: 'performanceBondsPaymentBonds' },
      },
      {
        path: 'commercial-bonds',
        component: CommercialSuretyBonds,
        data: { metaPage: 'commercialSuretyBonds' },
      },
      {
        path: 'commercial-bonds/license-permit-bonds',
        component: LicensePermitBonds,
        data: { metaPage: 'licensePermitBonds' },
      },
      { path: 'contract-bonds', component: ContractBonds, data: { metaPage: 'contractBonds' } },
      { path: 'contract-bonds/bid-bonds', component: BidBonds, data: { metaPage: 'bidBonds' } },
      { path: 'commercial-bonds/notary-bonds', component: NotaryBonds, data: { metaPage: 'notaryBonds' } },
    ],
  },

  {
    path: 'life-insurance',
    children: [
      { path: '', component: LifeInsurance, data: { metaPage: 'lifeInsurance' } },
      {
        path: 'whole-life-insurance',
        component: WholeLifeInsurance,
        data: { metaPage: 'wholeLifeInsurance' },
      },
      {
        path: 'universal-life-insurance',
        component: UniversalLifeInsurance,
        data: { metaPage: 'universalLifeInsurance' },
      },
      {
        path: 'final-expense-insurance',
        component: FinalExpenseInsurance,
        data: { metaPage: 'finalExpenseInsurance' },
      },
      {
        path: 'term-life-insurance',
        component: TermLifeInsurance,
        data: { metaPage: 'termLifeInsurance' },
      },
      {
        path: 'group-life-insurance',
        component: GroupLifeInsurance,
        data: { metaPage: 'groupLifeInsurance' },
      },
      {
        path: 'variable-life-insurance',
        component: VariableLifeInsurance,
        data: { metaPage: 'variableLifeInsurance' },
      },
    ],
  },
  {
    path: 'auto-insurance',
    children: [
      { path: '', component: AutoInsurance, data: { metaPage: 'autoInsurance' } },
      { path: 'car-insurance', component: CarInsurance, data: { metaPage: 'carInsurance' } },
      {
        path: 'motorcycle-insurance',
        component: MotorcycleInsurance,
        data: { metaPage: 'motorcycleInsurance' },
      },
      { path: 'boat-insurance', component: BoatInsurance, data: { metaPage: 'boatInsurance' } },
      { path: 'rv-motorhome-insurance', component: RvInsurance, data: { metaPage: 'rvInsurance' } },
      {
        path: 'classic-car-insurance',
        component: ClassicCarInsurance,
        data: { metaPage: 'classicCarInsurance' },
      },
      { path: 'sr-22-insurance', component: Sr22Insurance, data: { metaPage: 'sr22Insurance' } },
      {
        path: 'atv-utv-insurance',
        component: AtvAndUtvInsurance,
        data: { metaPage: 'atvAndUtvInsurance' },
      },
      {
        path: 'trailer-insurance',
        component: TrailerInsurance,
        data: { metaPage: 'trailerInsurance' },
      },
      {
        path: 'mexican-car-insurance',
        component: MexicanCarInsurance,
        data: { metaPage: 'mexicanCarInsurance' },
      },
      {
        path: 'rideshare-insurance',
        component: RideshareInsurance,
        data: { metaPage: 'rideshareInsurance' },
      },
      { path: 'houston-tx', component: HoustonTx, data: { metaPage: 'houstonTx' } },
      { path: 'san-antonio-tx', component: SanAntonioTx, data: { metaPage: 'sanAntonioTx' } },
      { path: 'dallas-tx', component: DallasTx, data: { metaPage: 'dallasTx' } },
      { path: 'arlington-tx', component: ArlingtonTx, data: { metaPage: 'arlingtonTx' } },
      { path: 'corpus-christi-tx', component: CorpusChristiTx, data: { metaPage: 'corpusChristiTx' } },
      { path: 'plano-tx', component: PlanoTx, data: { metaPage: 'planoTx' } },
      { path: 'lubbock-tx', component: LubbockTx, data: { metaPage: 'lubbockTx' } },
      { path: 'laredo-tx', component: LaredoTx, data: { metaPage: 'laredoTx' } },
      { path: 'irving-tx', component: IrvingTx, data: { metaPage: 'irvingTx' } },
      { path: 'garland-tx', component: GarlandTx, data: { metaPage: 'garlandTx' } },
      { path: 'frisco-tx', component: FriscoTx, data: { metaPage: 'friscoTx' } },
      { path: 'mckinney-tx', component: MckinneyTx, data: { metaPage: 'mckinneyTx' } },
      { path: 'amarillo-tx', component: AmarilloTx, data: { metaPage: 'amarilloTx' } },
      { path: 'grand-prairie-tx', component: GrandPrairieTx, data: { metaPage: 'grandPrairieTx' } },
      { path: 'brownsville-tx', component: BrownsvilleTx, data: { metaPage: 'brownsvilleTx' } },
      { path: 'killeen-tx', component: KilleenTx, data: { metaPage: 'killeenTx' } },
      { path: 'pasadena-tx', component: PasadenaTx, data: { metaPage: 'pasadenaTx' } },
      { path: 'denton-tx', component: DentonTx, data: { metaPage: 'dentonTx' } },
      { path: 'mesquite-tx', component: MesquiteTx, data: { metaPage: 'mesquiteTx' } },
      { path: 'mcallen-tx', component: McallenTx, data: { metaPage: 'mcallenTx' } },
      { path: 'allen-tx', component: AllenTx, data: { metaPage: 'allenTx' } },
      { path: 'tyler-tx', component: TylerTx, data: { metaPage: 'tylerTx' } },
      { path: 'new-braunfels-tx', component: NewBraunfelsTx, data: { metaPage: 'newBraunfelsTx' } },
      { path: 'edinburg-tx', component: EdinburgTx, data: { metaPage: 'edinburgTx' } },
      { path: 'conroe-tx', component: ConroeTx, data: { metaPage: 'conroeTx' } },
      { path: 'mission-tx', component: MissionTx, data: { metaPage: 'missionTx' } },
      { path: 'georgetown-tx', component: GeorgetownTx, data: { metaPage: 'georgetownTx' } },
      { path: 'baytown-tx', component: BaytownTx, data: { metaPage: 'baytownTx' } },
      { path: 'league-city-tx', component: LeagueCityTx, data: { metaPage: 'leagueCityTx' } },
      { path: 'sugar-land-tx', component: SugarLandTx, data: { metaPage: 'sugarLandTx' } },
      { path: 'san-angelo-tx', component: SanAngeloTx, data: { metaPage: 'sanAngeloTx' } },
      { path: 'temple-tx', component: TempleTx, data: { metaPage: 'templeTx' } },
      { path: 'bryan-tx', component: BryanTx, data: { metaPage: 'bryanTx' } },
      { path: 'atascocita-tx', component: AtascocitaTx, data: { metaPage: 'atascocitaTx' } },
      { path: 'beaumont-tx', component: BeaumontTx, data: { metaPage: 'beaumontTx' } },
      { path: 'wichita-falls-tx', component: WichitaFallsTx, data: { metaPage: 'wichitaFallsTx' } },
      { path: 'waco-tx', component: WacoTx, data: { metaPage: 'wacoTx' } },
      { path: 'midland-tx', component: MidlandTx, data: { metaPage: 'midlandTx' } },
      { path: 'carrollton-tx', component: CarrolltonTx, data: { metaPage: 'carrolltonTx' } },
      { path: 'lewisville-tx', component: LewisvilleTx, data: { metaPage: 'lewisvilleTx' } },
      { path: 'abilene-tx', component: AbileneTx, data: { metaPage: 'abileneTx' } },
      { path: 'round-rock-tx', component: RoundRockTx, data: { metaPage: 'roundRockTx' } },
      { path: 'odessa-tx', component: OdessaTx, data: { metaPage: 'odessaTx' } },
      { path: 'austin-tx', component: AustinTx, data: { metaPage: 'austinTx' } },
      { path: 'fort-worth-tx', component: FortWorthTx, data: { metaPage: 'fortWorthTx' } },
      { path: 'el-paso-tx', component: ElPasoTx, data: { metaPage: 'elPasoTx' } },
      { path: 'pearland-tx', component: PearlandTx, data: { metaPage: 'pearlandTx' } },
      { path: 'college-station-tx', component: CollegeStationTx, data: { metaPage: 'collegeStationTx' } },
      { path: 'the-woodlands-tx', component: TheWoodlandsTx, data: { metaPage: 'theWoodlandsTx' } },
      { path: 'richardson-tx', component: RichardsonTx, data: { metaPage: 'richardsonTx' } },
      { path: 'allen-tx', component: AllenTx, data: { metaPage: 'allenTx' } },
      { path: 'tyler-tx', component: TylerTx, data: { metaPage: 'tylerTx' } },
      { path: 'new-braunfels-tx', component: NewBraunfelsTx, data: { metaPage: 'newBraunfelsTx' } },
      { path: 'edinburg-tx', component: EdinburgTx, data: { metaPage: 'edinburgTx' } },
      { path: 'conroe-tx', component: ConroeTx, data: { metaPage: 'conroeTx' } },
      { path: 'mission-tx', component: MissionTx, data: { metaPage: 'missionTx' } },
      { path: 'georgetown-tx', component: GeorgetownTx, data: { metaPage: 'georgetownTx' } },
      { path: 'baytown-tx', component: BaytownTx, data: { metaPage: 'baytownTx' } },

    ],
  },

  {
    path: 'homeowners-insurance',
    children: [
      { path: '', component: HomeInsurance, data: { metaPage: 'homeInsurance' } },
      {
        path: 'houston-tx',
        component: HomeownersHoustonTx,
        data: { metaPage: 'homeownersHoustonTx' },
      },
      {
        path: 'san-antonio-tx',
        component: HomeownersSanAntonioTx,
        data: { metaPage: 'homeownersSanAntonioTx' },
      },
      {
        path: 'dallas-tx',
        component: HomeownersDallasTx,
        data: { metaPage: 'homeownersDallasTx' },
      },
      {
        path: 'austin-tx',
        component: HomeownersAustinTx,
        data: { metaPage: 'homeownersAustinTx' },
      },
      {
        path: 'fort-worth-tx',
        component: HomeownersFortWorthTx,
        data: { metaPage: 'homeownersFortWorthTx' },
      },
      {
        path: 'el-paso-tx',
        component: HomeownersElPasoTx,
        data: { metaPage: 'homeownersElPasoTx' },
      },
      {
        path: 'arlington-tx',
        component: HomeownersArlingtonTx,
        data: { metaPage: 'homeownersArlingtonTx' },
      },
      {
        path: 'corpus-christi-tx',
        component: HomeownersCorpusChristiTx,
        data: { metaPage: 'homeownersCorpusChristiTx' },
      },
      {
        path: 'plano-tx',
        component: HomeownersPlanoTx,
        data: { metaPage: 'homeownersPlanoTx' },
      },
      {
        path: 'lubbock-tx',
        component: HomeownersLubbockTx,
        data: { metaPage: 'homeownersLubbockTx' },
      },
      {
        path: 'laredo-tx',
        component: HomeownersLaredoTx,
        data: { metaPage: 'homeownersLaredoTx' },
      },
      {
        path: 'irving-tx',
        component: HomeownersIrvingTx,
        data: { metaPage: 'homeownersIrvingTx' },
      },
      {
        path: 'frisco-tx',
        component: HomeownersFriscoTx,
        data: { metaPage: 'homeownersFriscoTx' },
      },
      {
        path: 'garland-tx',
        component: HomeownersGarlandTx,
        data: { metaPage: 'homeownersGarlandTx' },
      },
      {
        path: 'mckinney-tx',
        component: HomeownersMckinneyTx,
        data: { metaPage: 'homeownersMckinneyTx' },
      },
      {
        path: 'amarillo-tx',
        component: HomeownersAmarilloTx,
        data: { metaPage: 'homeownersAmarilloTx' },
      },
      {
        path: 'grand-prairie-tx',
        component: HomeownersGrandPrairieTx,
        data: { metaPage: 'homeownersGrandPrairieTx' },
      },
      {
        path: 'brownsville-tx',
        component: HomeownersBrownsvilleTx,
        data: { metaPage: 'homeownersBrownsvilleTx' },
      },
      {
        path: 'killeen-tx',
        component: HomeownersKilleenTx,
        data: { metaPage: 'homeownersKilleenTx' },
      },
      {
        path: 'denton-tx',
        component: HomeownersDentonTx,
        data: { metaPage: 'homeownersDentonTx' },
      },
      {
        path: 'pasadena-tx',
        component: HomeownersPasadenaTxEn,
        data: { metaPage: 'homeownersPasadenaTx' },
      },
      {
        path: 'mesquite-tx',
        component: HomeownersMesquiteTxEn,
        data: { metaPage: 'homeownersMesquiteTx' },
      },
      {
        path: 'mcallen-tx',
        component: HomeownersMcallenTxEn,
        data: { metaPage: 'homeownersMcallenTx' },
      },
      {
        path: 'waco-tx',
        component: HomeownersWacoTxEn,
        data: { metaPage: 'homeownersWacoTx' },
      },
      {
        path: 'midland-tx',
        component: HomeownersMidlandTxEn,
        data: { metaPage: 'homeownersMidlandTx' },
      },
      {
        path: 'carrollton-tx',
        component: HomeownersCarrolltonTxEn,
        data: { metaPage: 'homeownersCarrolltonTx' },
      },
      {
        path: 'lewisville-tx',
        component: HomeownersLewisvilleTxEn,
        data: { metaPage: 'homeownersLewisvilleTx' },
      },
      {
        path: 'abilene-tx',
        component: HomeownersAbileneTxEn,
        data: { metaPage: 'homeownersAbileneTx' },
      },
      {
        path: 'round-rock-tx',
        component: HomeownersRoundRockTxEn,
        data: { metaPage: 'homeownersRoundRockTx' },
      },
      {
        path: 'pearland-tx',
        component: HomeownersPearlandTxEn,
        data: { metaPage: 'homeownersPearlandTx' },
      },
      {
        path: 'college-station-tx',
        component: HomeownersCollegeStationTx,
        data: { metaPage: 'homeownersCollegeStationTx' },
      },
      {
        path: 'the-woodlands-tx',
        component: HomeownersTheWoodlandsTx,
        data: { metaPage: 'homeownersTheWoodlandsTx' },
      },
      {
        path: 'richardson-tx',
        component: HomeownersRichardsonTx,
        data: { metaPage: 'homeownersRichardsonTx' },
      },
      {
        path: 'league-city-tx',
        component: HomeownersLeagueCityTx,
        data: { metaPage: 'homeownersLeagueCityTx' },
      },
      {
        path: 'odessa-tx',
        component: HomeownersOdessaTx,
        data: { metaPage: 'homeownersOdessaTx' },
      },
      {
        path: 'beaumont-tx',
        component: HomeownersBeaumontTx,
        data: { metaPage: 'homeownersBeaumontTx' },
      },
      {
        path: 'allen-tx',
        component: HomeownersAllenTx,
        data: { metaPage: 'homeownersAllenTx' },
      },
      {
        path: 'sugar-land-tx',
        component: HomeownersSugarLandTx,
        data: { metaPage: 'homeownersSugarLandTx' },
      },
      {
        path: 'tyler-tx',
        component: HomeownersTylerTx,
        data: { metaPage: 'homeownersTylerTx' },
      },
      {
        path: 'new-braunfels-tx',
        component: HomeownersNewBraunfelsTx,
        data: { metaPage: 'homeownersNewBraunfelsTx' },
      },
      {
        path: 'edinburg-tx',
        component: HomeownersEdinburgTx,
        data: { metaPage: 'homeownersEdinburgTx' },
      },
      {
        path: 'wichita-falls-tx',
        component: HomeownersWichitaFallsTx,
        data: { metaPage: 'homeownersWichitaFallsTx' },
      },
      {
        path: 'conroe-tx',
        component: HomeownersConroeTx,
        data: { metaPage: 'homeownersConroeTx' },
      },
      {
        path: 'san-angelo-tx',
        component: HomeownersSanAngeloTx,
        data: { metaPage: 'homeownersSanAngeloTx' },
      },
      {
        path: 'atascocita-tx',
        component: HomeownersAtascocitaTx,
        data: { metaPage: 'homeownersAtascocitaTx' },
      },
      {
        path: 'temple-tx',
        component: HomeownersTempleTx,
        data: { metaPage: 'homeownersTempleTx' },
      },
      {
        path: 'mission-tx',
        component: HomeownersMissionTx,
        data: { metaPage: 'homeownersMissionTx' },
      },
      {
        path: 'baytown-tx',
        component: HomeownersBaytownTx,
        data: { metaPage: 'homeownersBaytownTx' },
      },
      {
        path: 'bryan-tx',
        component: HomeownersBryanTx,
        data: { metaPage: 'homeownersBryanTx' },
      },
      {
        path: 'georgetown-tx',
        component: HomeownersGeorgetownTx,
        data: { metaPage: 'homeownersGeorgetownTx' },
      },
      {
        path: 'renters-insurance',
        component: RentersInsurance,
        data: { metaPage: 'rentersInsurance' },
      },
      { path: 'condo-insurance', component: CondoInsurance, data: { metaPage: 'condoInsurance' } },
      {
        path: 'manufactured-mobile-home-insurance',
        component: ManufacturedMobileHomeInsurance,
        data: { metaPage: 'manufacturedMobileHomeInsurance' },
      },
      {
        path: 'landlord-insurance',
        component: LandlordInsurance,
        data: { metaPage: 'landlordInsurance' },
      },
      {
        path: 'earthquake-insurance',
        component: EarthquakeInsurance,
        data: { metaPage: 'earthquakeInsurance' },
      },
      {
        path: 'windstorm-hail-insurance',
        component: WindstormHailInsurance,
        data: { metaPage: 'windstormHailInsurance' },
      },
      { path: 'flood-insurance', component: FloodInsurance, data: { metaPage: 'floodInsurance' } },
    ],
  },

  {
    path: 'commercial-insurance',
    children: [
      { path: '', component: CommercialInsurance, data: { metaPage: 'commercialInsurance' } },
      {
        path: 'professional-liability-insurance',
        component: ProfessionalLiabilityInsurance,
        data: { metaPage: 'professionalLiabilityInsurance' },
      },
      {
        path: 'general-liability-insurance',
        component: GeneralLiabilityInsurance,
        data: { metaPage: 'generalLiabilityInsurance' },
      },
      {
        path: 'workers-compensation-insurance',
        component: WorkersCompensationInsurance,
        data: { metaPage: 'workersCompensationInsurance' },
      },
      {
        path: 'commercial-property-insurance',
        component: CommercialPropertyInsurance,
        data: { metaPage: 'commercialPropertyInsurance' },
      },
      {
        path: 'commercial-auto-insurance',
        component: CommercialAutoInsurance,
        data: { metaPage: 'commercialAutoInsurance' },
      },
      {
        path: 'business-owners-policy-bop',
        component: BusinessOwnerInsurance,
        data: { metaPage: 'businessOwnersPolicyBOP' },
      },
      {
        path: 'employment-practices-liability-insurance-epli',
        component: EmploymentPracticesLiabilityInsurance,
        data: { metaPage: 'employmentPracticesLiabilityInsuranceEPLI' },
      },
      {
        path: 'cyber-liability-insurance',
        component: CyberLiabilityInsurance,
        data: { metaPage: 'cyberLiabilityInsurance' },
      },
      {
        path: 'builders-risk-construction-insurance',
        component: BuildersRiskInsurance,
        data: { metaPage: 'buildersRiskConstructionInsurance' },
      },
      {
        path: 'directors-officers-liability-insurance-do',
        component: DirectorsOfficersLiabilityInsurance,
        data: { metaPage: 'directorsOfficersLiabilityInsuranceDO' },
      },
      {
        path: 'inland-marine-insurance',
        component: InlandMarineInsurance,
        data: { metaPage: 'inlandMarineInsurance' },
      },
      {
        path: 'commercial-umbrella-insurance',
        component: CommercialUmbrellaInsurance,
        data: { metaPage: 'commercialUmbrellaInsurance' },
      },
    ],
  },

  // { path: 'our-locations-detail/:id', component: LocationDetail },

  // Spanish
  {
    path: 'es',
    children: [
      { path: '', component: Home, pathMatch: 'full', data: { metaPage: 'home' } },
      { path: 'contacto', component: Contact, data: { metaPage: 'contact' } },
      {
        path: 'servicios-de-seguros',
        component: InsuranceServices,
        data: { metaPage: 'insuranceServices' },
      },
      { path: 'sobre-nosotros', component: About, data: { metaPage: 'about' } },
      { path: 'politica-de-privacidad', component: Privacy, data: { metaPage: 'privacy' } },
      { path: 'terminos-y-condiciones', component: Terms, data: { metaPage: 'terms' } },
      { path: 'carreras', component: Careers, data: { metaPage: 'careers' } },
      { path: 'seguro-umbrella', component: UmbrellaInsurance, data: { metaPage: 'umbrellaInsurance' } },
      { path: 'gracias', component: Thankyou },
      { path: 'contacto/gracias', component: Thankyou, data: { thankType: 'contact' } },
      { path: 'carreras/gracias', component: Thankyou, data: { thankType: 'career' } },

      { path: 'obtener-una-cotizacion', component: GetAQuote, data: { metaPage: 'getAQuote' } },
      {
        path: 'solicitar-una-cotizacion-personalizada',
        component: GetCustomQuote,
        data: { metaPage: 'getCustomQuote' },
      },
      {
        path: 'seguros-de-auto/cotizacion',
        component: GetAutoQuote,
        data: { metaPage: 'getAutoQuote' },
      },
      {
        path: 'seguros-de-vivienda/cotizacion',
        component: GetHomeQuote,
        data: { metaPage: 'getHomeQuote' },
      },
      {
        path: 'seguros-comerciales/cotizacion',
        component: GetCommercialQuote,
        data: { metaPage: 'getCommercialQuote' },
      },
      {
        path: 'seguros-de-vida/cotizacion',
        component: GetLifeQuote,
        data: { metaPage: 'getLifeQuote' },
      },
      {
        path: 'seguros-de-salud/cotizacion',
        component: GetHealthQuote,
        data: { metaPage: 'getHealthQuote' },
      },
      {
        path: 'fianzas/cotizacion',
        component: GetSuretyQuote,
        data: { metaPage: 'getSuretyQuote' },
      },

      {
        path: 'seguros-de-auto',
        children: [
          { path: '', component: AutoInsurance, data: { metaPage: 'autoInsurance' } },
          { path: 'seguro-de-carro', component: CarInsurance, data: { metaPage: 'carInsurance' } },
          {
            path: 'seguro-de-motocicleta',
            component: MotorcycleInsurance,
            data: { metaPage: 'motorcycleInsurance' },
          },
          { path: 'seguro-de-bote', component: BoatInsurance, data: { metaPage: 'boatInsurance' } },
          {
            path: 'seguro-de-rv-y-motorhome',
            component: RvInsurance,
            data: { metaPage: 'rvInsurance' },
          },
          {
            path: 'seguro-de-autos-clasicos',
            component: ClassicCarInsurance,
            data: { metaPage: 'classicCarInsurance' },
          },
          { path: 'seguro-sr-22', component: Sr22Insurance, data: { metaPage: 'sr22Insurance' } },
          {
            path: 'seguro-para-atv-y-utv',
            component: AtvAndUtvInsurance,
            data: { metaPage: 'atvAndUtvInsurance' },
          },
          {
            path: 'seguro-de-remolque',
            component: TrailerInsurance,
            data: { metaPage: 'trailerInsurance' },
          },
          {
            path: 'seguro-de-auto-en-mexico',
            component: MexicanCarInsurance,
            data: { metaPage: 'mexicanCarInsurance' },
          },
          {
            path: 'seguro-para-rideshare',
            component: RideshareInsurance,
            data: { metaPage: 'rideshareInsurance' },
          },
          { path: 'houston-tx', component: HoustonTx, data: { metaPage: 'houstonTx' } },
          { path: 'san-antonio-tx', component: SanAntonioTx, data: { metaPage: 'sanAntonioTx' } },
          { path: 'dallas-tx', component: DallasTx, data: { metaPage: 'dallasTx' } },
          { path: 'arlington-tx', component: ArlingtonTx, data: { metaPage: 'arlingtonTx' } },
          { path: 'corpus-christi-tx', component: CorpusChristiTx, data: { metaPage: 'corpusChristiTx' } },
          { path: 'plano-tx', component: PlanoTx, data: { metaPage: 'planoTx' } },
          { path: 'lubbock-tx', component: LubbockTx, data: { metaPage: 'lubbockTx' } },
          { path: 'laredo-tx', component: LaredoTx, data: { metaPage: 'laredoTx' } },
          { path: 'irving-tx', component: IrvingTx, data: { metaPage: 'irvingTx' } },
          { path: 'garland-tx', component: GarlandTx, data: { metaPage: 'garlandTx' } },
          { path: 'frisco-tx', component: FriscoTx, data: { metaPage: 'friscoTx' } },
          { path: 'mckinney-tx', component: MckinneyTx, data: { metaPage: 'mckinneyTx' } },
          { path: 'amarillo-tx', component: AmarilloTx, data: { metaPage: 'amarilloTx' } },
          { path: 'grand-prairie-tx', component: GrandPrairieTx, data: { metaPage: 'grandPrairieTx' } },
          { path: 'brownsville-tx', component: BrownsvilleTx, data: { metaPage: 'brownsvilleTx' } },
          { path: 'killeen-tx', component: KilleenTx, data: { metaPage: 'killeenTx' } },
          { path: 'pasadena-tx', component: PasadenaTx, data: { metaPage: 'pasadenaTx' } },
          { path: 'denton-tx', component: DentonTx, data: { metaPage: 'dentonTx' } },
      { path: 'mesquite-tx', component: MesquiteTx, data: { metaPage: 'mesquiteTx' } },
      { path: 'mcallen-tx', component: McallenTx, data: { metaPage: 'mcallenTx' } },
      { path: 'allen-tx', component: AllenTx, data: { metaPage: 'allenTx' } },
      { path: 'tyler-tx', component: TylerTx, data: { metaPage: 'tylerTx' } },
      { path: 'new-braunfels-tx', component: NewBraunfelsTx, data: { metaPage: 'newBraunfelsTx' } },
      { path: 'edinburg-tx', component: EdinburgTx, data: { metaPage: 'edinburgTx' } },
      { path: 'conroe-tx', component: ConroeTx, data: { metaPage: 'conroeTx' } },
      { path: 'mission-tx', component: MissionTx, data: { metaPage: 'missionTx' } },
      { path: 'georgetown-tx', component: GeorgetownTx, data: { metaPage: 'georgetownTx' } },
      { path: 'baytown-tx', component: BaytownTx, data: { metaPage: 'baytownTx' } },
      { path: 'league-city-tx', component: LeagueCityTx, data: { metaPage: 'leagueCityTx' } },
      { path: 'sugar-land-tx', component: SugarLandTx, data: { metaPage: 'sugarLandTx' } },
      { path: 'san-angelo-tx', component: SanAngeloTx, data: { metaPage: 'sanAngeloTx' } },
      { path: 'temple-tx', component: TempleTx, data: { metaPage: 'templeTx' } },
      { path: 'bryan-tx', component: BryanTx, data: { metaPage: 'bryanTx' } },
      { path: 'atascocita-tx', component: AtascocitaTx, data: { metaPage: 'atascocitaTx' } },
      { path: 'beaumont-tx', component: BeaumontTx, data: { metaPage: 'beaumontTx' } },
      { path: 'wichita-falls-tx', component: WichitaFallsTx, data: { metaPage: 'wichitaFallsTx' } },
      { path: 'waco-tx', component: WacoTx, data: { metaPage: 'wacoTx' } },
      { path: 'midland-tx', component: MidlandTx, data: { metaPage: 'midlandTx' } },
      { path: 'carrollton-tx', component: CarrolltonTx, data: { metaPage: 'carrolltonTx' } },
      { path: 'lewisville-tx', component: LewisvilleTx, data: { metaPage: 'lewisvilleTx' } },
      { path: 'abilene-tx', component: AbileneTx, data: { metaPage: 'abileneTx' } },
      { path: 'round-rock-tx', component: RoundRockTx, data: { metaPage: 'roundRockTx' } },
      { path: 'odessa-tx', component: OdessaTx, data: { metaPage: 'odessaTx' } },
          { path: 'austin-tx', component: AustinTx, data: { metaPage: 'austinTx' } },
          { path: 'fort-worth-tx', component: FortWorthTx, data: { metaPage: 'fortWorthTx' } },
          { path: 'el-paso-tx', component: ElPasoTx, data: { metaPage: 'elPasoTx' } },
          { path: 'pearland-tx', component: PearlandTx, data: { metaPage: 'pearlandTx' } },
          { path: 'college-station-tx', component: CollegeStationTx, data: { metaPage: 'collegeStationTx' } },
          { path: 'the-woodlands-tx', component: TheWoodlandsTx, data: { metaPage: 'theWoodlandsTx' } },
          { path: 'richardson-tx', component: RichardsonTx, data: { metaPage: 'richardsonTx' } },
          { path: 'allen-tx', component: AllenTx, data: { metaPage: 'allenTx' } },
          { path: 'tyler-tx', component: TylerTx, data: { metaPage: 'tylerTx' } },
          { path: 'new-braunfels-tx', component: NewBraunfelsTx, data: { metaPage: 'newBraunfelsTx' } },
          { path: 'edinburg-tx', component: EdinburgTx, data: { metaPage: 'edinburgTx' } },
          { path: 'conroe-tx', component: ConroeTx, data: { metaPage: 'conroeTx' } },
          { path: 'mission-tx', component: MissionTx, data: { metaPage: 'missionTx' } },
          { path: 'georgetown-tx', component: GeorgetownTx, data: { metaPage: 'georgetownTx' } },
          { path: 'baytown-tx', component: BaytownTx, data: { metaPage: 'baytownTx' } },


        ],
      },
      {
        path: 'seguros-de-vivienda',
        children: [
          { path: '', component: HomeInsurance, data: { metaPage: 'homeInsurance' } },
          {
            path: 'houston-tx',
            component: HomeownersHoustonTx,
            data: { metaPage: 'homeownersHoustonTx' },
          },
          {
            path: 'san-antonio-tx',
            component: HomeownersSanAntonioTx,
            data: { metaPage: 'homeownersSanAntonioTx' },
          },
          {
            path: 'dallas-tx',
            component: HomeownersDallasTx,
            data: { metaPage: 'homeownersDallasTx' },
          },
          {
            path: 'austin-tx',
            component: HomeownersAustinTx,
            data: { metaPage: 'homeownersAustinTx' },
          },
          {
            path: 'fort-worth-tx',
            component: HomeownersFortWorthTx,
            data: { metaPage: 'homeownersFortWorthTx' },
          },
          {
            path: 'el-paso-tx',
            component: HomeownersElPasoTx,
            data: { metaPage: 'homeownersElPasoTx' },
          },
          {
            path: 'arlington-tx',
            component: HomeownersArlingtonTx,
            data: { metaPage: 'homeownersArlingtonTx' },
          },
          {
            path: 'corpus-christi-tx',
            component: HomeownersCorpusChristiTx,
            data: { metaPage: 'homeownersCorpusChristiTx' },
          },
          {
            path: 'plano-tx',
            component: HomeownersPlanoTx,
            data: { metaPage: 'homeownersPlanoTx' },
          },
          {
            path: 'lubbock-tx',
            component: HomeownersLubbockTx,
            data: { metaPage: 'homeownersLubbockTx' },
          },
          {
            path: 'laredo-tx',
            component: HomeownersLaredoTx,
            data: { metaPage: 'homeownersLaredoTx' },
          },
          {
            path: 'irving-tx',
            component: HomeownersIrvingTx,
            data: { metaPage: 'homeownersIrvingTx' },
          },
          {
            path: 'frisco-tx',
            component: HomeownersFriscoTx,
            data: { metaPage: 'homeownersFriscoTx' },
          },
          {
            path: 'garland-tx',
            component: HomeownersGarlandTx,
            data: { metaPage: 'homeownersGarlandTx' },
          },
          {
            path: 'mckinney-tx',
            component: HomeownersMckinneyTx,
            data: { metaPage: 'homeownersMckinneyTx' },
          },
          {
            path: 'amarillo-tx',
            component: HomeownersAmarilloTx,
            data: { metaPage: 'homeownersAmarilloTx' },
          },
          {
            path: 'grand-prairie-tx',
            component: HomeownersGrandPrairieTx,
            data: { metaPage: 'homeownersGrandPrairieTx' },
          },
          {
            path: 'brownsville-tx',
            component: HomeownersBrownsvilleTx,
            data: { metaPage: 'homeownersBrownsvilleTx' },
          },
          {
            path: 'killeen-tx',
            component: HomeownersKilleenTx,
            data: { metaPage: 'homeownersKilleenTx' },
          },
          {
            path: 'denton-tx',
            component: HomeownersDentonTx,
            data: { metaPage: 'homeownersDentonTx' },
          },
          {
            path: 'pasadena-tx',
            component: HomeownersPasadenaTx,
            data: { metaPage: 'homeownersPasadenaTx' },
          },
          {
            path: 'mesquite-tx',
            component: HomeownersMesquiteTx,
            data: { metaPage: 'homeownersMesquiteTx' },
          },
          {
            path: 'mcallen-tx',
            component: HomeownersMcallenTx,
            data: { metaPage: 'homeownersMcallenTx' },
          },
          {
            path: 'waco-tx',
            component: HomeownersWacoTx,
            data: { metaPage: 'homeownersWacoTx' },
          },
          {
            path: 'midland-tx',
            component: HomeownersMidlandTx,
            data: { metaPage: 'homeownersMidlandTx' },
          },
          {
            path: 'carrollton-tx',
            component: HomeownersCarrolltonTx,
            data: { metaPage: 'homeownersCarrolltonTx' },
          },
          {
            path: 'lewisville-tx',
            component: HomeownersLewisvilleTx,
            data: { metaPage: 'homeownersLewisvilleTx' },
          },
          {
            path: 'abilene-tx',
            component: HomeownersAbileneTx,
            data: { metaPage: 'homeownersAbileneTx' },
          },
          {
            path: 'round-rock-tx',
            component: HomeownersRoundRockTx,
            data: { metaPage: 'homeownersRoundRockTx' },
          },
          {
            path: 'pearland-tx',
            component: HomeownersPearlandTx,
            data: { metaPage: 'homeownersPearlandTx' },
          },
          {
            path: 'college-station-tx',
            component: HomeownersCollegeStationTx,
            data: { metaPage: 'homeownersCollegeStationTx' },
          },
          {
            path: 'the-woodlands-tx',
            component: HomeownersTheWoodlandsTx,
            data: { metaPage: 'homeownersTheWoodlandsTx' },
          },
          {
            path: 'richardson-tx',
            component: HomeownersRichardsonTx,
            data: { metaPage: 'homeownersRichardsonTx' },
          },
          {
            path: 'league-city-tx',
            component: HomeownersLeagueCityTx,
            data: { metaPage: 'homeownersLeagueCityTx' },
          },
          {
            path: 'odessa-tx',
            component: HomeownersOdessaTx,
            data: { metaPage: 'homeownersOdessaTx' },
          },
          {
            path: 'beaumont-tx',
            component: HomeownersBeaumontTx,
            data: { metaPage: 'homeownersBeaumontTx' },
          },
          {
            path: 'allen-tx',
            component: HomeownersAllenTx,
            data: { metaPage: 'homeownersAllenTx' },
          },
          {
            path: 'sugar-land-tx',
            component: HomeownersSugarLandTx,
            data: { metaPage: 'homeownersSugarLandTx' },
          },
          {
            path: 'tyler-tx',
            component: HomeownersTylerTx,
            data: { metaPage: 'homeownersTylerTx' },
          },
          {
            path: 'new-braunfels-tx',
            component: HomeownersNewBraunfelsTx,
            data: { metaPage: 'homeownersNewBraunfelsTx' },
          },
          {
            path: 'edinburg-tx',
            component: HomeownersEdinburgTx,
            data: { metaPage: 'homeownersEdinburgTx' },
          },
          {
            path: 'wichita-falls-tx',
            component: HomeownersWichitaFallsTx,
            data: { metaPage: 'homeownersWichitaFallsTx' },
          },
          {
            path: 'conroe-tx',
            component: HomeownersConroeTx,
            data: { metaPage: 'homeownersConroeTx' },
          },
          {
            path: 'san-angelo-tx',
            component: HomeownersSanAngeloTx,
            data: { metaPage: 'homeownersSanAngeloTx' },
          },
          {
            path: 'atascocita-tx',
            component: HomeownersAtascocitaTx,
            data: { metaPage: 'homeownersAtascocitaTx' },
          },
          {
            path: 'temple-tx',
            component: HomeownersTempleTx,
            data: { metaPage: 'homeownersTempleTx' },
          },
          {
            path: 'mission-tx',
            component: HomeownersMissionTx,
            data: { metaPage: 'homeownersMissionTx' },
          },
          {
            path: 'baytown-tx',
            component: HomeownersBaytownTx,
            data: { metaPage: 'homeownersBaytownTx' },
          },
          {
            path: 'bryan-tx',
            component: HomeownersBryanTx,
            data: { metaPage: 'homeownersBryanTx' },
          },
          {
            path: 'georgetown-tx',
            component: HomeownersGeorgetownTx,
            data: { metaPage: 'homeownersGeorgetownTx' },
          },
          {
            path: 'seguros-para-inquilinos',
            component: RentersInsurance,
            data: { metaPage: 'rentersInsurance' },
          },
          {
            path: 'seguros-para-condominios',
            component: CondoInsurance,
            data: { metaPage: 'condoInsurance' },
          },
          {
            path: 'seguros-para-casas-prefabricadas-y-movil',
            component: ManufacturedMobileHomeInsurance,
            data: { metaPage: 'manufacturedMobileHomeInsurance' },
          },
          {
            path: 'seguros-para-propietarios',
            component: LandlordInsurance,
            data: { metaPage: 'landlordInsurance' },
          },
          {
            path: 'seguros-contra-terremotos',
            component: EarthquakeInsurance,
            data: { metaPage: 'earthquakeInsurance' },
          },
          {
            path: 'seguros-contra-vientos-y-granizo',
            component: WindstormHailInsurance,
            data: { metaPage: 'windstormHailInsurance' },
          },
          {
            path: 'seguros-contra-inundaciones',
            component: FloodInsurance,
            data: { metaPage: 'floodInsurance' },
          },
        ],
      },
      {
        path: 'seguros-comerciales',
        children: [
          { path: '', component: CommercialInsurance, data: { metaPage: 'commercialInsurance' } },
          {
            path: 'seguro-de-responsabilidad-profesional-eo',
            component: ProfessionalLiabilityInsurance,
            data: { metaPage: 'professionalLiabilityInsurance' },
          },
          {
            path: 'seguro-de-responsabilidad-general',
            component: GeneralLiabilityInsurance,
            data: { metaPage: 'generalLiabilityInsurance' },
          },
          {
            path: 'seguro-de-compensacion-laboral',
            component: WorkersCompensationInsurance,
            data: { metaPage: 'workersCompensationInsurance' },
          },
          {
            path: 'seguro-de-propiedad-comercial',
            component: CommercialPropertyInsurance,
            data: { metaPage: 'commercialPropertyInsurance' },
          },
          {
            path: 'seguro-de-auto-comercial',
            component: CommercialAutoInsurance,
            data: { metaPage: 'commercialAutoInsurance' },
          },
          {
            path: 'politica-para-propietarios-de-negocios-bop',
            component: BusinessOwnerInsurance,
            data: { metaPage: 'businessOwnersPolicyBOP' },
          },
          {
            path: 'seguro-de-responsabilidad-en-practicas-laborales-epli',
            component: EmploymentPracticesLiabilityInsurance,
            data: { metaPage: 'employmentPracticesLiabilityInsuranceEPLI' },
          },
          {
            path: 'seguro-de-responsabilidad-cibernetica',
            component: CyberLiabilityInsurance,
            data: { metaPage: 'cyberLiabilityInsurance' },
          },
          {
            path: 'seguro-contra-riesgos-de-construccion',
            component: BuildersRiskInsurance,
            data: { metaPage: 'buildersRiskConstructionInsurance' },
          },
          {
            path: 'seguro-de-responsabilidad-directores-y-oficiales-do',
            component: DirectorsOfficersLiabilityInsurance,
            data: { metaPage: 'directorsOfficersLiabilityInsuranceDO' },
          },
          {
            path: 'seguro-de-transporte-terrestre',
            component: InlandMarineInsurance,
            data: { metaPage: 'inlandMarineInsurance' },
          },
          {
            path: 'seguro-umbrella-comercial',
            component: CommercialUmbrellaInsurance,
            data: { metaPage: 'commercialUmbrellaInsurance' },
          },
        ],
      },
      {
        path: 'seguros-de-vida',
        children: [
          { path: '', component: LifeInsurance, data: { metaPage: 'lifeInsurance' } },
          {
            path: 'seguro-de-vida-entero',
            component: WholeLifeInsurance,
            data: { metaPage: 'wholeLifeInsurance' },
          },
          {
            path: 'seguro-de-vida-universal',
            component: UniversalLifeInsurance,
            data: { metaPage: 'universalLifeInsurance' },
          },
          {
            path: 'seguro-de-gastos-finales',
            component: FinalExpenseInsurance,
            data: { metaPage: 'finalExpenseInsurance' },
          },
          {
            path: 'seguro-de-vida-a-plazo',
            component: TermLifeInsurance,
            data: { metaPage: 'termLifeInsurance' },
          },
          {
            path: 'seguro-de-vida-grupal',
            component: GroupLifeInsurance,
            data: { metaPage: 'groupLifeInsurance' },
          },
          {
            path: 'seguro-de-vida-variable',
            component: VariableLifeInsurance,
            data: { metaPage: 'variableLifeInsurance' },
          },
        ],
      },
      {
        path: 'seguros-de-salud',
        children: [
          { path: '', component: HealthInsurance, data: { metaPage: 'healthInsurance' } },
          {
            path: 'seguro-de-salud-familiar',
            component: FamilyHealthInsurance,
            data: { metaPage: 'familyHealthInsurance' },
          },
          {
            path: 'seguro-de-grupo-para-pequenas-empresas',
            component: SmallBusinessHealthInsurance,
            data: { metaPage: 'smallBusinessHealthInsurance' },
          },
          {
            path: 'seguro-medicare-suplementario-medigap',
            component: MedicareSupplementInsurance,
            data: { metaPage: 'medicareSupplementInsurance' },
          },
          {
            path: 'seguro-dental-y-de-vision',
            component: DentalVisionInsurance,
            data: { metaPage: 'dentalVisionInsurance' },
          },
          {
            path: 'seguro-de-salud-a-corto-plazo',
            component: ShortTermHealthInsurance,
            data: { metaPage: 'shortTermHealthInsurance' },
          },
          {
            path: 'seguro-de-salud-individual',
            component: IndividualHealthInsurance,
            data: { metaPage: 'individualHealthInsurance' },
          },
          {
            path: 'seguro-de-salud-para-empleadores-y-grupos',
            component: EmployerGroupHealthInsurance,
            data: { metaPage: 'employerGroupHealthInsurance' },
          },
          {
            path: 'seguro-de-salud-para-viajes',
            component: TravelHealthInsurance,
            data: { metaPage: 'travelHealthInsurance' },
          },
          {
            path: 'planes-aca-mercado-de-seguros',
            component: AcaMarketplacePlansInsurance,
            data: { metaPage: 'acaMarketplacePlans' },
          },
        ],
      },
      {
        path: 'fianzas',
        children: [
          { path: '', component: SuretyBondInsurance, data: { metaPage: 'suretyBonds' } },
          {
            path: 'fianzas-de-contrato/fianzas-de-cumplimiento-y-pago',
            component: PerformanceBondsPaymentBonds,
            data: { metaPage: 'performanceBondsPaymentBonds' },
          },
          {
            path: 'fianzas-comerciales',
            component: CommercialSuretyBonds,
            data: { metaPage: 'commercialSuretyBonds' },
          },
          {
            path: 'fianzas-comerciales/fianzas-de-licencias-y-permisos',
            component: LicensePermitBonds,
            data: { metaPage: 'licensePermitBonds' },
          },
          { path: 'fianzas-de-contrato', component: ContractBonds, data: { metaPage: 'contractBonds' } },
          { path: 'fianzas-de-contrato/fianzas-de-oferta', component: BidBonds, data: { metaPage: 'bidBonds' } },
          { path: 'fianzas-comerciales/fianzas-notariales', component: NotaryBonds, data: { metaPage: 'notaryBonds' } },
        ],
      },
      {
        path: 'nuestras-ubicaciones',
        component: OurLocations,
        runGuardsAndResolvers: 'always',
        data: { metaPage: 'ourLocations' },
      },
      {
        path: 'nuestras-ubicaciones/707-shotwell-st-a-houston-tx-77020',
        component: OfficeDetail,
        runGuardsAndResolvers: 'always',
        data: { metaPage: 'location_707-shotwell-st-a-houston-tx-77020' },
      },
      {
        path: 'nuestras-ubicaciones/11503-southwest-fwy-b-houston-tx-77031',
        component: OfficeDetail,
        runGuardsAndResolvers: 'always',
        data: { metaPage: 'location_11503-southwest-fwy-b-houston-tx-77031' },
      },
      {
        path: 'nuestras-ubicaciones/10547-s-post-oak-rd-houston-tx-77035',
        component: OfficeDetail,
        runGuardsAndResolvers: 'always',
        data: { metaPage: 'location_10547-s-post-oak-rd-houston-tx-77035' },
      },
      {
        path: 'nuestras-ubicaciones/5712-antoine-dr-houston-tx-77091',
        component: OfficeDetail,
        runGuardsAndResolvers: 'always',
        data: { metaPage: 'location_5712-antoine-dr-houston-tx-77091' },
      },
      {
        path: 'nuestras-ubicaciones/5206-airline-dr-g-houston-tx-77022',
        component: OfficeDetail,
        runGuardsAndResolvers: 'always',
        data: { metaPage: 'location_5206-airline-dr-g-houston-tx-77022' },
      },
      {
        path: 'nuestras-ubicaciones/123-e-texas-ave-baytown-tx-77520',
        component: OfficeDetail,
        runGuardsAndResolvers: 'always',
        data: { metaPage: 'location_123-e-texas-ave-baytown-tx-77520' },
      },
      {
        path: 'nuestras-ubicaciones/:id',
        component: LocationDetail,
        runGuardsAndResolvers: 'always',
      },
      { path: 'seguro-de-titulo', component: TitleInsurance, data: { metaPage: 'titleInsurance' } },
      { path: 'traspaso-de-titulo', component: TitleTransfer, data: { metaPage: 'titleTransfer' } },
      { path: 'seguro-para-mascotas', component: PetInsurance, data: { metaPage: 'petInsurance' } },
      { path: 'proteccion-contra-robo-de-identidad', component: IdentityTheftProtection, data: { metaPage: 'identityTheftProtection' } },
    ],
  },

  // Wildcard must always be last
  { path: '**', redirectTo: '' },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}

export const routeTranslations: Record<string, Record<string, string>> = {
  contact: {
    en: 'contact-us',
    es: 'contacto',
  },
  about: {
    en: 'about-us',
    es: 'sobre-nosotros',
  },
  insuranceServices: {
    en: 'insurance-services',
    es: 'servicios-de-seguros',
  },
  privacyPolicy: {
    en: 'privacy-policy',
    es: 'politica-de-privacidad',
  },
  termsAndConditions: {
    en: 'terms-and-conditions',
    es: 'terminos-y-condiciones',
  },

  careers: {
    en: 'careers',
    es: 'carreras',
  },

  thankyou: {
    en: 'thank-you',
    es: 'gracias',
  },
  contactThankYou: {
    en: 'contact-us/thank-you',
    es: 'contacto/gracias',
  },
  careersThankYou: {
    en: 'careers/thank-you',
    es: 'carreras/gracias',
  },
  getAQuote: {
    en: 'get-a-quote',
    es: 'obtener-una-cotizacion',
  },
  requestACustomQuote: {
    en: 'request-a-custom-quote',
    es: 'solicitar-una-cotizacion-personalizada',
  },
  getAutoQuote: {
    en: 'auto-insurance/quote',
    es: 'seguros-de-auto/cotizacion',
  },
  ourLocations: {
    en: 'our-locations',
    es: 'nuestras-ubicaciones',
  },
  'ourLocations/:id': {
    en: 'our-locations/:id',
    es: 'nuestras-ubicaciones/:id',
  },
  getHomeQuote: {
    en: 'homeowners-insurance/quote',
    es: 'seguros-de-vivienda/cotizacion',
  },
  getCommercialQuote: {
    en: 'commercial-insurance/quote',
    es: 'seguros-comerciales/cotizacion',
  },
  getLifeQuote: {
    en: 'life-insurance/quote',
    es: 'seguros-de-vida/cotizacion',
  },
  getHealthQuote: {
    en: 'health-insurance/quote',
    es: 'seguros-de-salud/cotizacion',
  },
  getSuretyQuote: {
    en: 'surety-bonds/quote',
    es: 'fianzas/cotizacion',
  },
  autoInsurance: {
    en: 'auto-insurance',
    es: 'seguros-de-auto',
  },
  homeInsurance: {
    en: 'homeowners-insurance',
    es: 'seguros-de-vivienda',
  },
  homeownersHoustonTx: {
    en: 'homeowners-insurance/houston-tx',
    es: 'seguros-de-vivienda/houston-tx',
  },
  homeownersSanAntonioTx: {
    en: 'homeowners-insurance/san-antonio-tx',
    es: 'seguros-de-vivienda/san-antonio-tx',
  },
  homeownersDallasTx: {
    en: 'homeowners-insurance/dallas-tx',
    es: 'seguros-de-vivienda/dallas-tx',
  },
  homeownersAustinTx: {
    en: 'homeowners-insurance/austin-tx',
    es: 'seguros-de-vivienda/austin-tx',
  },
  homeownersFortWorthTx: {
    en: 'homeowners-insurance/fort-worth-tx',
    es: 'seguros-de-vivienda/fort-worth-tx',
  },
  homeownersElPasoTx: {
    en: 'homeowners-insurance/el-paso-tx',
    es: 'seguros-de-vivienda/el-paso-tx',
  },
  homeownersArlingtonTx: {
    en: 'homeowners-insurance/arlington-tx',
    es: 'seguros-de-vivienda/arlington-tx',
  },
  homeownersCorpusChristiTx: {
    en: 'homeowners-insurance/corpus-christi-tx',
    es: 'seguros-de-vivienda/corpus-christi-tx',
  },
  homeownersPlanoTx: {
    en: 'homeowners-insurance/plano-tx',
    es: 'seguros-de-vivienda/plano-tx',
  },
  homeownersLubbockTx: {
    en: 'homeowners-insurance/lubbock-tx',
    es: 'seguros-de-vivienda/lubbock-tx',
  },
  homeownersLaredoTx: {
    en: 'homeowners-insurance/laredo-tx',
    es: 'seguros-de-vivienda/laredo-tx',
  },
  homeownersIrvingTx: {
    en: 'homeowners-insurance/irving-tx',
    es: 'seguros-de-vivienda/irving-tx',
  },
  homeownersFriscoTx: {
    en: 'homeowners-insurance/frisco-tx',
    es: 'seguros-de-vivienda/frisco-tx',
  },
  homeownersGarlandTx: {
    en: 'homeowners-insurance/garland-tx',
    es: 'seguros-de-vivienda/garland-tx',
  },
  homeownersMckinneyTx: {
    en: 'homeowners-insurance/mckinney-tx',
    es: 'seguros-de-vivienda/mckinney-tx',
  },
  homeownersAmarilloTx: {
    en: 'homeowners-insurance/amarillo-tx',
    es: 'seguros-de-vivienda/amarillo-tx',
  },
  homeownersGrandPrairieTx: {
    en: 'homeowners-insurance/grand-prairie-tx',
    es: 'seguros-de-vivienda/grand-prairie-tx',
  },
  homeownersBrownsvilleTx: {
    en: 'homeowners-insurance/brownsville-tx',
    es: 'seguros-de-vivienda/brownsville-tx',
  },
  homeownersKilleenTx: {
    en: 'homeowners-insurance/killeen-tx',
    es: 'seguros-de-vivienda/killeen-tx',
  },
  homeownersDentonTx: {
    en: 'homeowners-insurance/denton-tx',
    es: 'seguros-de-vivienda/denton-tx',
  },
  homeownersPasadenaTx: {
    en: 'homeowners-insurance/pasadena-tx',
    es: 'seguros-de-vivienda/pasadena-tx',
  },
  homeownersMesquiteTx: {
    en: 'homeowners-insurance/mesquite-tx',
    es: 'seguros-de-vivienda/mesquite-tx',
  },
  homeownersMcallenTx: {
    en: 'homeowners-insurance/mcallen-tx',
    es: 'seguros-de-vivienda/mcallen-tx',
  },
  homeownersWacoTx: {
    en: 'homeowners-insurance/waco-tx',
    es: 'seguros-de-vivienda/waco-tx',
  },
  homeownersMidlandTx: {
    en: 'homeowners-insurance/midland-tx',
    es: 'seguros-de-vivienda/midland-tx',
  },
  homeownersCarrolltonTx: {
    en: 'homeowners-insurance/carrollton-tx',
    es: 'seguros-de-vivienda/carrollton-tx',
  },
  homeownersLewisvilleTx: {
    en: 'homeowners-insurance/lewisville-tx',
    es: 'seguros-de-vivienda/lewisville-tx',
  },
  homeownersAbileneTx: {
    en: 'homeowners-insurance/abilene-tx',
    es: 'seguros-de-vivienda/abilene-tx',
  },
  homeownersRoundRockTx: {
    en: 'homeowners-insurance/round-rock-tx',
    es: 'seguros-de-vivienda/round-rock-tx',
  },
  homeownersPearlandTx: {
    en: 'homeowners-insurance/pearland-tx',
    es: 'seguros-de-vivienda/pearland-tx',
  },
  homeownersCollegeStationTx: {
    en: 'homeowners-insurance/college-station-tx',
    es: 'seguros-de-vivienda/college-station-tx',
  },
  homeownersTheWoodlandsTx: {
    en: 'homeowners-insurance/the-woodlands-tx',
    es: 'seguros-de-vivienda/the-woodlands-tx',
  },
  homeownersRichardsonTx: {
    en: 'homeowners-insurance/richardson-tx',
    es: 'seguros-de-vivienda/richardson-tx',
  },
  homeownersLeagueCityTx: {
    en: 'homeowners-insurance/league-city-tx',
    es: 'seguros-de-vivienda/league-city-tx',
  },
  homeownersOdessaTx: {
    en: 'homeowners-insurance/odessa-tx',
    es: 'seguros-de-vivienda/odessa-tx',
  },
  homeownersBeaumontTx: {
    en: 'homeowners-insurance/beaumont-tx',
    es: 'seguros-de-vivienda/beaumont-tx',
  },
  homeownersAllenTx: {
    en: 'homeowners-insurance/allen-tx',
    es: 'seguros-de-vivienda/allen-tx',
  },
  homeownersSugarLandTx: {
    en: 'homeowners-insurance/sugar-land-tx',
    es: 'seguros-de-vivienda/sugar-land-tx',
  },
  homeownersTylerTx: {
    en: 'homeowners-insurance/tyler-tx',
    es: 'seguros-de-vivienda/tyler-tx',
  },
  homeownersNewBraunfelsTx: {
    en: 'homeowners-insurance/new-braunfels-tx',
    es: 'seguros-de-vivienda/new-braunfels-tx',
  },
  homeownersEdinburgTx: {
    en: 'homeowners-insurance/edinburg-tx',
    es: 'seguros-de-vivienda/edinburg-tx',
  },
  homeownersWichitaFallsTx: {
    en: 'homeowners-insurance/wichita-falls-tx',
    es: 'seguros-de-vivienda/wichita-falls-tx',
  },
  homeownersConroeTx: {
    en: 'homeowners-insurance/conroe-tx',
    es: 'seguros-de-vivienda/conroe-tx',
  },
  homeownersSanAngeloTx: {
    en: 'homeowners-insurance/san-angelo-tx',
    es: 'seguros-de-vivienda/san-angelo-tx',
  },
  homeownersAtascocitaTx: {
    en: 'homeowners-insurance/atascocita-tx',
    es: 'seguros-de-vivienda/atascocita-tx',
  },
  homeownersTempleTx: {
    en: 'homeowners-insurance/temple-tx',
    es: 'seguros-de-vivienda/temple-tx',
  },
  homeownersMissionTx: {
    en: 'homeowners-insurance/mission-tx',
    es: 'seguros-de-vivienda/mission-tx',
  },
  homeownersBaytownTx: {
    en: 'homeowners-insurance/baytown-tx',
    es: 'seguros-de-vivienda/baytown-tx',
  },
  homeownersBryanTx: {
    en: 'homeowners-insurance/bryan-tx',
    es: 'seguros-de-vivienda/bryan-tx',
  },
  homeownersGeorgetownTx: {
    en: 'homeowners-insurance/georgetown-tx',
    es: 'seguros-de-vivienda/georgetown-tx',
  },
  commercialInsurance: {
    en: 'commercial-insurance',
    es: 'seguros-comerciales',
  },
  lifeInsurance: {
    en: 'life-insurance',
    es: 'seguros-de-vida',
  },
  healthInsurance: {
    en: 'health-insurance',
    es: 'seguros-de-salud',
  },
  suretyBondInsurance: {
    en: 'surety-bonds',
    es: 'fianzas',
  },
  carInsurance: {
    en: 'auto-insurance/car-insurance',
    es: 'seguros-de-auto/seguro-de-carro',
  },
  motorcycleInsurance: {
    en: 'auto-insurance/motorcycle-insurance',
    es: 'seguros-de-auto/seguro-de-motocicleta',
  },
  boatInsurance: {
    en: 'auto-insurance/boat-insurance',
    es: 'seguros-de-auto/seguro-de-bote',
  },
  rvInsurance: {
    en: 'auto-insurance/rv-motorhome-insurance',
    es: 'seguros-de-auto/seguro-de-rv-y-motorhome',
  },
  classicCarInsurance: {
    en: 'auto-insurance/classic-car-insurance',
    es: 'seguros-de-auto/seguro-de-autos-clasicos',
  },
  sr22Insurance: {
    en: 'auto-insurance/sr-22-insurance',
    es: 'seguros-de-auto/seguro-sr-22',
  },
  atvAndUtvInsurance: {
    en: 'auto-insurance/atv-utv-insurance',
    es: 'seguros-de-auto/seguro-para-atv-y-utv',
  },
  trailerInsurance: {
    en: 'auto-insurance/trailer-insurance',
    es: 'seguros-de-auto/seguro-de-remolque',
  },
  mexicanCarInsurance: {
    en: 'auto-insurance/mexican-car-insurance',
    es: 'seguros-de-auto/seguro-de-auto-en-mexico',
  },
  rideshareInsurance: {
    en: 'auto-insurance/rideshare-insurance',
    es: 'seguros-de-auto/seguro-para-rideshare',
  },
  rentersInsurance: {
    en: 'homeowners-insurance/renters-insurance',
    es: 'seguros-de-vivienda/seguros-para-inquilinos',
  },
  condoInsurance: {
    en: 'homeowners-insurance/condo-insurance',
    es: 'seguros-de-vivienda/seguros-para-condominios',
  },
  manufacturedMobileHomeInsurance: {
    en: 'homeowners-insurance/manufactured-mobile-home-insurance',
    es: 'seguros-de-vivienda/seguros-para-casas-prefabricadas-y-movil',
  },
  landlordInsurance: {
    en: 'homeowners-insurance/landlord-insurance',
    es: 'seguros-de-vivienda/seguros-para-propietarios',
  },
  earthquakeInsurance: {
    en: 'homeowners-insurance/earthquake-insurance',
    es: 'seguros-de-vivienda/seguros-contra-terremotos',
  },
  windstormHailInsurance: {
    en: 'homeowners-insurance/windstorm-hail-insurance',
    es: 'seguros-de-vivienda/seguros-contra-vientos-y-granizo',
  },
  floodInsurance: {
    en: 'homeowners-insurance/flood-insurance',
    es: 'seguros-de-vivienda/seguros-contra-inundaciones',
  },
  professionalLiabilityInsurance: {
    en: 'commercial-insurance/professional-liability-insurance',
    es: 'seguros-comerciales/seguro-de-responsabilidad-profesional-eo',
  },
  generalLiabilityInsurance: {
    en: 'commercial-insurance/general-liability-insurance',
    es: 'seguros-comerciales/seguro-de-responsabilidad-general',
  },
  workersCompensationInsurance: {
    en: 'commercial-insurance/workers-compensation-insurance',
    es: 'seguros-comerciales/seguro-de-compensacion-laboral',
  },
  commercialPropertyInsurance: {
    en: 'commercial-insurance/commercial-property-insurance',
    es: 'seguros-comerciales/seguro-de-propiedad-comercial',
  },
  commercialAutoInsurance: {
    en: 'commercial-insurance/commercial-auto-insurance',
    es: 'seguros-comerciales/seguro-de-auto-comercial',
  },
  businessOwnerInsurance: {
    en: 'commercial-insurance/business-owners-policy-bop',
    es: 'seguros-comerciales/politica-para-propietarios-de-negocios-bop',
  },
  employmentPracticesLiabilityInsurance: {
    en: 'commercial-insurance/employment-practices-liability-insurance-epli',
    es: 'seguros-comerciales/seguro-de-responsabilidad-en-practicas-laborales-epli',
  },
  cyberLiabilityInsurance: {
    en: 'commercial-insurance/cyber-liability-insurance',
    es: 'seguros-comerciales/seguro-de-responsabilidad-cibernetica',
  },
  buildersRiskInsurance: {
    en: 'commercial-insurance/builders-risk-construction-insurance',
    es: 'seguros-comerciales/seguro-contra-riesgos-de-construccion',
  },
  directorsOfficersLiabilityInsurance: {
    en: 'commercial-insurance/directors-officers-liability-insurance-do',
    es: 'seguros-comerciales/seguro-de-responsabilidad-directores-y-oficiales-do',
  },
  inlandMarineInsurance: {
    en: 'commercial-insurance/inland-marine-insurance',
    es: 'seguros-comerciales/seguro-de-transporte-terrestre',
  },
  commercialUmbrellaInsurance: {
    en: 'commercial-insurance/commercial-umbrella-insurance',
    es: 'seguros-comerciales/seguro-umbrella-comercial',
  },
  umbrellaInsurance: {
    en: 'umbrella-insurance',
    es: 'seguro-umbrella',
  },
  wholeLifeInsurance: {
    en: 'life-insurance/whole-life-insurance',
    es: 'seguros-de-vida/seguro-de-vida-entero',
  },
  universalLifeInsurance: {
    en: 'life-insurance/universal-life-insurance',
    es: 'seguros-de-vida/seguro-de-vida-universal',
  },
  finalExpenseInsurance: {
    en: 'life-insurance/final-expense-insurance',
    es: 'seguros-de-vida/seguro-de-gastos-finales',
  },
  termLifeInsurance: {
    en: 'life-insurance/term-life-insurance',
    es: 'seguros-de-vida/seguro-de-vida-a-plazo',
  },
  groupLifeInsurance: {
    en: 'life-insurance/group-life-insurance',
    es: 'seguros-de-vida/seguro-de-vida-grupal',
  },
  familyHealthInsurance: {
    en: 'health-insurance/family-health-insurance',
    es: 'seguros-de-salud/seguro-de-salud-familiar',
  },
  smallBusinessHealthInsurance: {
    en: 'health-insurance/small-business-group-insurance',
    es: 'seguros-de-salud/seguro-de-grupo-para-pequenas-empresas',
  },
  medicareSupplementInsurance: {
    en: 'health-insurance/medicare-supplement-medigap-insurance',
    es: 'seguros-de-salud/seguro-medicare-suplementario-medigap',
  },
  dentalVisionInsurance: {
    en: 'health-insurance/dental-vision-insurance',
    es: 'seguros-de-salud/seguro-dental-y-de-vision',
  },
  shortTermHealthInsurance: {
    en: 'health-insurance/short-term-health-insurance',
    es: 'seguros-de-salud/seguro-de-salud-a-corto-plazo',
  },
  variableLifeInsurance: {
    en: 'life-insurance/variable-life-insurance',
    es: 'seguros-de-vida/seguro-de-vida-variable',
  },
  individualHealthInsurance: {
    en: 'health-insurance/individual-health-insurance',
    es: 'seguros-de-salud/seguro-de-salud-individual',
  },
  employerGroupHealthInsurance: {
    en: 'health-insurance/employer-group-health-insurance',
    es: 'seguros-de-salud/seguro-de-salud-para-empleadores-y-grupos',
  },
  travelHealthInsurance: {
    en: 'health-insurance/travel-health-insurance',
    es: 'seguros-de-salud/seguro-de-salud-para-viajes',
  },
  acaMarketplacePlansInsurance: {
    en: 'health-insurance/aca-marketplace-plans',
    es: 'seguros-de-salud/planes-aca-mercado-de-seguros',
  },
  performanceBondsPaymentBonds: {
    en: 'surety-bonds/contract-bonds/performance-payment-bonds',
    es: 'fianzas/fianzas-de-contrato/fianzas-de-cumplimiento-y-pago',
  },
  commercialSuretyBonds: {
    en: 'surety-bonds/commercial-bonds',
    es: 'fianzas/fianzas-comerciales',
  },
  licensePermitBonds: {
    en: 'surety-bonds/commercial-bonds/license-permit-bonds',
    es: 'fianzas/fianzas-comerciales/fianzas-de-licencias-y-permisos',
  },
  contractBonds: {
    en: 'surety-bonds/contract-bonds',
    es: 'fianzas/fianzas-de-contrato',
  },
  bidBonds: {
    en: 'surety-bonds/contract-bonds/bid-bonds',
    es: 'fianzas/fianzas-de-contrato/fianzas-de-oferta',
  },
  notaryBonds: {
    en: 'surety-bonds/commercial-bonds/notary-bonds',
    es: 'fianzas/fianzas-comerciales/fianzas-notariales',
  },
  titleInsurance: {
    en: 'title-insurance',
    es: 'seguro-de-titulo',
  },
  titleTransfer: {
    en: 'title-transfer',
    es: 'traspaso-de-titulo',
  },
  petInsurance: {
    en: 'pet-insurance',
    es: 'seguro-para-mascotas',
  },
  identityTheftProtection: {
    en: 'identity-theft-protection',
    es: 'proteccion-contra-robo-de-identidad',
  },
  houstonTx: {
    en: 'auto-insurance/houston-tx',
    es: 'seguros-de-auto/houston-tx',
  },
  sanAntonioTx: {
    en: 'auto-insurance/san-antonio-tx',
    es: 'seguros-de-auto/san-antonio-tx',
  },
  dallasTx: {
    en: 'auto-insurance/dallas-tx',
    es: 'seguros-de-auto/dallas-tx',
  },
  arlingtonTx: {
    en: 'auto-insurance/arlington-tx',
    es: 'seguros-de-auto/arlington-tx',
  },
  corpusChristiTx: {
    en: 'auto-insurance/corpus-christi-tx',
    es: 'seguros-de-auto/corpus-christi-tx',
  },
  planoTx: {
    en: 'auto-insurance/plano-tx',
    es: 'seguros-de-auto/plano-tx',
  },
  lubbockTx: {
    en: 'auto-insurance/lubbock-tx',
    es: 'seguros-de-auto/lubbock-tx',
  },
  laredoTx: {
    en: 'auto-insurance/laredo-tx',
    es: 'seguros-de-auto/laredo-tx',
  },
  irvingTx: {
    en: 'auto-insurance/irving-tx',
    es: 'seguros-de-auto/irving-tx',
  },
  garlandTx: {
    en: 'auto-insurance/garland-tx',
    es: 'seguros-de-auto/garland-tx',
  },
  friscoTx: {
    en: 'auto-insurance/frisco-tx',
    es: 'seguros-de-auto/frisco-tx',
  },
  mckinneyTx: {
    en: 'auto-insurance/mckinney-tx',
    es: 'seguros-de-auto/mckinney-tx',
  },
  amarilloTx: {
    en: 'auto-insurance/amarillo-tx',
    es: 'seguros-de-auto/amarillo-tx',
  },
  grandPrairieTx: {
    en: 'auto-insurance/grand-prairie-tx',
    es: 'seguros-de-auto/grand-prairie-tx',
  },
  brownsvilleTx: {
    en: 'auto-insurance/brownsville-tx',
    es: 'seguros-de-auto/brownsville-tx',
  },
  killeenTx: {
    en: 'auto-insurance/killeen-tx',
    es: 'seguros-de-auto/killeen-tx',
  },
  pasadenaTx: {
    en: 'auto-insurance/pasadena-tx',
    es: 'seguros-de-auto/pasadena-tx',
  },
  dentonTx: {
    en: 'auto-insurance/denton-tx',
    es: 'seguros-de-auto/denton-tx',
  },
  mesquiteTx: {
    en: 'auto-insurance/mesquite-tx',
    es: 'seguros-de-auto/mesquite-tx',
  },
  mcallenTx: {
    en: 'auto-insurance/mcallen-tx',
    es: 'seguros-de-auto/mcallen-tx',
  },
  allenTx: {
    en: 'auto-insurance/allen-tx',
    es: 'seguros-de-auto/allen-tx',
  },
  tylerTx: {
    en: 'auto-insurance/tyler-tx',
    es: 'seguros-de-auto/tyler-tx',
  },
  newBraunfelsTx: {
    en: 'auto-insurance/new-braunfels-tx',
    es: 'seguros-de-auto/new-braunfels-tx',
  },
  edinburgTx: {
    en: 'auto-insurance/edinburg-tx',
    es: 'seguros-de-auto/edinburg-tx',
  },
  conroeTx: {
    en: 'auto-insurance/conroe-tx',
    es: 'seguros-de-auto/conroe-tx',
  },
  missionTx: {
    en: 'auto-insurance/mission-tx',
    es: 'seguros-de-auto/mission-tx',
  },
  georgetownTx: {
    en: 'auto-insurance/georgetown-tx',
    es: 'seguros-de-auto/georgetown-tx',
  },
  baytownTx: {
    en: 'auto-insurance/baytown-tx',
    es: 'seguros-de-auto/baytown-tx',
  },
  leagueCityTx: {
    en: 'auto-insurance/league-city-tx',
    es: 'seguros-de-auto/league-city-tx',
  },
  sugarLandTx: {
    en: 'auto-insurance/sugar-land-tx',
    es: 'seguros-de-auto/sugar-land-tx',
  },
  sanAngeloTx: {
    en: 'auto-insurance/san-angelo-tx',
    es: 'seguros-de-auto/san-angelo-tx',
  },
  templeTx: {
    en: 'auto-insurance/temple-tx',
    es: 'seguros-de-auto/temple-tx',
  },
  bryanTx: {
    en: 'auto-insurance/bryan-tx',
    es: 'seguros-de-auto/bryan-tx',
  },
  atascocitaTx: {
    en: 'auto-insurance/atascocita-tx',
    es: 'seguros-de-auto/atascocita-tx',
  },
  beaumontTx: {
    en: 'auto-insurance/beaumont-tx',
    es: 'seguros-de-auto/beaumont-tx',
  },
  wichitaFallsTx: {
    en: 'auto-insurance/wichita-falls-tx',
    es: 'seguros-de-auto/wichita-falls-tx',
  },
  wacoTx: {
    en: 'auto-insurance/waco-tx',
    es: 'seguros-de-auto/waco-tx',
  },
  midlandTx: {
    en: 'auto-insurance/midland-tx',
    es: 'seguros-de-auto/midland-tx',
  },
  carrolltonTx: {
    en: 'auto-insurance/carrollton-tx',
    es: 'seguros-de-auto/carrollton-tx',
  },
  lewisvilleTx: {
    en: 'auto-insurance/lewisville-tx',
    es: 'seguros-de-auto/lewisville-tx',
  },
  abileneTx: {
    en: 'auto-insurance/abilene-tx',
    es: 'seguros-de-auto/abilene-tx',
  },
  roundRockTx: {
    en: 'auto-insurance/round-rock-tx',
    es: 'seguros-de-auto/round-rock-tx',
  },
  odessaTx: {
    en: 'auto-insurance/odessa-tx',
    es: 'seguros-de-auto/odessa-tx',
  },
  austinTx: {
    en: 'auto-insurance/austin-tx',
    es: 'seguros-de-auto/austin-tx',
  },
  fortWorthTx: {
    en: 'auto-insurance/fort-worth-tx',
    es: 'seguros-de-auto/fort-worth-tx',
  },
  elPasoTx: {
    en: 'auto-insurance/el-paso-tx',
    es: 'seguros-de-auto/el-paso-tx',
  },
  pearlandTx: {
    en: 'auto-insurance/pearland-tx',
    es: 'seguros-de-auto/pearland-tx',
  },
  collegeStationTx: {
    en: 'auto-insurance/college-station-tx',
    es: 'seguros-de-auto/college-station-tx',
  },
  theWoodlandsTx: {
    en: 'auto-insurance/the-woodlands-tx',
    es: 'seguros-de-auto/the-woodlands-tx',
  },
  richardsonTx: {
    en: 'auto-insurance/richardson-tx',
    es: 'seguros-de-auto/richardson-tx',
  },
 
};
