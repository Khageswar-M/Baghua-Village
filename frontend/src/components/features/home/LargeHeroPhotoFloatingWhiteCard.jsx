import { FloatingCard } from "./components";

const LargeHeroPhotoFloatingWhiteCard = () => {
  return (
    <section className="flex items-center justify-center w-full mt-10 md:mt-15 lg:mt-14 relative">
        
        <div className="w-full rounded-md overflow-hidden shadow-lg shadow-black/40">
            {/* LARGE HERO PHOTO */}
            <img 
                src="https://placehold.co/600x200/orange/white"
                alt="Placeholder" 
                className='w-full h-36 md:h-56 lg:h-full object-cover'
            />
        </div>

        <FloatingCard />


    </section>
  )
}

export default LargeHeroPhotoFloatingWhiteCard;