import ProfessionalPortfolio from '@/components/ProfessionalPortfolio';
import { getPortfolioContent } from '@/lib/get-portfolio-content';

export default async function Home() {
  return <ProfessionalPortfolio content={await getPortfolioContent()} />;
}
