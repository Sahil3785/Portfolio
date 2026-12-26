import Faq from '../components/Faq';
import NextPage from '../components/NextPage';
import PageHeader from '../components/PageHeader';
import Plans from '../components/Plans';
import { pageFor } from '../data/content';

export default function PricingPage() {
  return (
    <>
      <PageHeader page={pageFor('/pricing')} />
      <Plans />
      <Faq />
      <NextPage current="/pricing" />
    </>
  );
}
