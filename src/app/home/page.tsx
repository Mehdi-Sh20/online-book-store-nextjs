
import Container from '../../components/Container';
import Events from '../../components/home-body-sections/books-event/Events';
import TrustpilotOurCostumer from '../../components/home-body-sections/TrustpilotOurCustomer';
import SlidingImage from '../../components/sliding-image/SlidingImage';
import PopularBooks from '../../components/home-body-sections/popular-books/PopularBooks';


export default function Home() {
  
  return (

    <main className='pb-44'>
      {/* Customer Reviews Section: */}
      <section aria-label="Customer Reviews">
        <TrustpilotOurCostumer />
      </section>

      {/* Main Content Container: */}
      <Container>
        {/* Sliding Images: */}
        <section aria-label="Featured Books">
          <SlidingImage />
        </section>

        {/* Upcoming Events: */}
        <section aria-label="Events">
          <Events />
        </section>

        {/* Popular Books: */}
        <section aria-label="Popular Books" className="mb-16">
          
          {/* EXTERA COMPONENT: */}
          <PopularBooks />
          
        </section>
      </Container>
    </main>
    
  );
}

