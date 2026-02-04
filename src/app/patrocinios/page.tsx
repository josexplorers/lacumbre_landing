import BrandBeneficts from "@/src/components/sponsorsSections/BrandBeneficitsSponsors";
import BrandSponsors from "@/src/components/sponsorsSections/BrandSponsors";
import CGMSponsors from "@/src/components/sponsorsSections/CGMSponsors";
import FormRequestSponsors from "@/src/components/sponsorsSections/FormRequestSponsors";
import FrontSponsors from "@/src/components/sponsorsSections/FrontSponsors";
import IntegrationSponsors from "@/src/components/sponsorsSections/IntegrationSponsors";
import NavSponsors from "@/src/components/sponsorsSections/NavSponsors";
import OportunitySponsors from "@/src/components/sponsorsSections/OportunitySponsors";
import PropposalSponsors from "@/src/components/sponsorsSections/ProposalSponsors";
import RequestSponsors from "@/src/components/sponsorsSections/RequestSponsors";
import WhySponsors from "@/src/components/sponsorsSections/WhySponsors";

export default function SponsorsPage() {
  return (
    <div>
      <NavSponsors />
      <FrontSponsors />
      <div className="bg-[url('/images/background-general.png')] bg-cover bg-center bg-no-repeat">
        <BrandSponsors />
        <WhySponsors />
        <BrandBeneficts />
        <OportunitySponsors />
        <IntegrationSponsors />
        <PropposalSponsors />
        <RequestSponsors />
        <FormRequestSponsors />
        <CGMSponsors />
      </div>
    </div>
  );
}
