import Banner from '@/components/Banner';
import { Layout } from '@/components/Layout';
import { ReactElement } from 'react';

export default function Home(): ReactElement {
  return (
    <Layout>
      <Banner
        imageURL="/banner-moda.jpg"
        title="Super Ofertas"
        description="Até 50% de desconto em produtos selecionados"
        alt="Moda"
      />
    </Layout>
  );
}
