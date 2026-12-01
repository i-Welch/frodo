import type { WhiteLabelConfig } from './types';
import { arthurStateBank } from './arthur-state-bank';
import { firstRelianceBank } from './first-reliance-bank';
import { colonyBankcorp } from './colony-bankcorp';
import { carolinaBankTrust } from './carolina-bank-trust';
import { coastalStatesBank } from './coastal-states-bank';
import { oconeeFederal } from './oconee-federal';
import { andersonBrothersBank } from './anderson-brothers-bank';
import { southernFirstBank } from './southern-first-bank';
import { southernBankTrust } from './southern-bank-trust';
import { southAtlanticBank } from './south-atlantic-bank';
import { conwayNationalBank } from './conway-national-bank';
import { bankOfTravelersRest } from './bank-of-travelers-rest';
import { securityFederalBank } from './security-federal-bank';
import { coastalCarolinaNationalBank } from './coastal-carolina-national-bank';
import { firstCapitalBankCharleston } from './first-capital-bank-charleston';
import { firstPalmettoBank } from './first-palmetto-bank';
import { beaconCommunityBank } from './beacon-community-bank';
import { queensboroughNationalBank } from './queensborough-national-bank';
import { vallantBank } from './vallant-bank';
import { firstCommunityBankSc } from './first-community-bank-sc';
import { countybank } from './countybank';
import { optusBank } from './optus-bank';
import { optimumbank } from './optimumbank';
import { oconeStateBank } from './oconee-state-bank';
import { amerisBank } from './ameris-bank';
import { unitedBank } from './united-bank';
import { ravenBank } from './raven-bank';
import { revFederalCreditUnion } from './rev-federal-credit-union';
import { palmettoCitizensFcu } from './palmetto-citizens-federal-credit-union';
import { championsFirstCreditUnion } from './champions-first-credit-union';
import { foundersFederalCreditUnion } from './founders-federal-credit-union';
import { robinsFinancialCreditUnion } from './robins-financial-credit-union';
import { additionFinancialCreditUnion } from './addition-financial-credit-union';
import { communityFirstCreditUnionOfFlorida } from './community-first-credit-union-of-florida';
import { civicFederalCreditUnion } from './civic-federal-credit-union';
import { uwharrieBank } from './uwharrie-bank';
import { wilsonBankAndTrust } from './wilson-bank-and-trust';
import { cogentBank } from './cogent-bank';
import { chesapeakeBank } from './chesapeake-bank';
import { bankplus } from './bankplus';

/** All white-label demo configs. Add a new bank by dropping a config here. */
export const WL_CONFIGS: WhiteLabelConfig[] = [
  ravenBank,
  southernBankTrust,
  arthurStateBank,
  firstRelianceBank,
  colonyBankcorp,
  carolinaBankTrust,
  coastalStatesBank,
  oconeeFederal,
  andersonBrothersBank,
  southernFirstBank,
  southAtlanticBank,
  conwayNationalBank,
  bankOfTravelersRest,
  securityFederalBank,
  coastalCarolinaNationalBank,
  firstCapitalBankCharleston,
  firstPalmettoBank,
  beaconCommunityBank,
  queensboroughNationalBank,
  vallantBank,
  firstCommunityBankSc,
  countybank,
  optusBank,
  optimumbank,
  oconeStateBank,
  amerisBank,
  unitedBank,
  revFederalCreditUnion,
  palmettoCitizensFcu,
  championsFirstCreditUnion,
  foundersFederalCreditUnion,
  robinsFinancialCreditUnion,
  additionFinancialCreditUnion,
  communityFirstCreditUnionOfFlorida,
  civicFederalCreditUnion,
  uwharrieBank,
  wilsonBankAndTrust,
  cogentBank,
  chesapeakeBank,
  bankplus,
];

export function getWlConfig(slug: string): WhiteLabelConfig | undefined {
  return WL_CONFIGS.find((c) => c.slug === slug);
}
