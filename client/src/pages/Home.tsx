import { useState } from "react";
import { Button } from "@/components/ui/button";
import { MapPin, Bed, Bath, Maximize2, Phone, Mail, Image as ImageIcon } from "lucide-react";
import { APP_TITLE } from "@/const";
import ImageGallery from "@/components/ImageGallery";
import WhatsAppButton from "@/components/WhatsAppButton";

interface Property {
  id: number;
  name: string;
  location: string;
  price: string;
  bedrooms: number;
  bathrooms: number;
  area: number;
  image: string;
  images: string[];
  description: string;
}

const properties: Property[] = [
  {
    id: 1,
    name: "Apartamento 01",
    location: "Praia Grande",
    price: "sob consulta",
    bedrooms: 3,
    bathrooms: 2,
    area: 70,
    image: "/images/435/apartamento-numero-01-16722693553337.jpg",
    images: [
      "/images/435/apartamento-numero-01-1672359557483.jpg",
      "/images/435/apartamento-numero-01-16723595577776.jpg",
      "/images/435/apartamento-numero-01-16723595579358.jpg",
      "/images/435/apartamento-numero-01-16723595580794.jpg",
      "/images/435/apartamento-numero-01-16723595582077.jpg",
      "/images/435/apartamento-numero-01-16723595583163.jpg",
      "/images/435/apartamento-numero-01-16723595584159.jpg",
      "/images/435/apartamento-numero-01-16723595585128.jpg",
      "/images/435/apartamento-numero-01-16723595585626.jpg",
      "/images/435/apartamento-numero-01-16723595586113.jpg",
      "/images/435/apartamento-numero-01-16723595586799.jpg",
      "/images/435/apartamento-numero-01-16723595588033.jpg",
      "/images/435/apartamento-numero-01-16723595589182.jpg",
      "/images/435/apartamento-numero-01-16723595590373.jpg",
      "/images/435/apartamento-numero-01-16723595591376.jpg",
      "/images/435/apartamento-numero-01-16723595592811.jpg",
      "/images/435/apartamento-numero-01-16723595593339.jpg",
      "/images/435/apartamento-numero-01-16723595594221.jpg",
      "/images/435/apartamento-numero-01-16723595595577.jpg",
      "/images/435/apartamento-numero-01-16723595596815.jpg"
    ],
    description: "Capacidade para até 10 pessoas, 200m da Praia Grande de Ubatuba."
  },
  {
    id: 2,
    name: "Apartamento 02",
    location: "Praia Grande",
    price: "sob consulta",
    bedrooms: 3,
    bathrooms: 2,
    area: 45,
    image: "/images/436/apartamento-numero-02-167235945113.jpg",
    images: [
      "/images/436/apartamento-numero-02-16723596556341.jpg",
      "/images/436/apartamento-numero-02-16723596559575.jpg",
      "/images/436/apartamento-numero-02-16723596560085.jpg",
      "/images/436/apartamento-numero-02-16723596561137.jpg",
      "/images/436/apartamento-numero-02-16723596561971.jpg",
      "/images/436/apartamento-numero-02-16723596562455.jpg",
      "/images/436/apartamento-numero-02-16723596563223.jpg",
      "/images/436/apartamento-numero-02-16723596565663.jpg"
    ],
    description: "Capacidade para até 5 pessoas, 200m da Praia Grande de Ubatuba."
  },
  {
    id: 3,
    name: "Apartamento 03",
    location: "Praia Grande",
    price: "sob consulta",
    bedrooms: 3,
    bathrooms: 2,
    area: 45,
    image: "/images/437/apartamento-numero-03-16723606105439.jpg",
    images: [
      "/images/437/apartamento-numero-03-16723606103456.jpg",
      "/images/437/apartamento-numero-03-16723606101898.jpg",
      "/images/437/apartamento-numero-03-16723606100686.jpg",
      "/images/437/apartamento-numero-03-16723606099479.jpg",
      "/images/437/apartamento-numero-03-16723606098758.jpg",
      "/images/437/apartamento-numero-03-16723606096378.jpg",
      "/images/437/apartamento-numero-03-16723606094813.jpg",
      "/images/437/apartamento-numero-03-16723606094335.jpg",
      "/images/437/apartamento-numero-03-16723606093449.jpg",
      "/images/437/apartamento-numero-03-16723606092395.jpg",
      "/images/437/apartamento-numero-03-16723606091884.jpg",
      "/images/437/apartamento-numero-03-16723606090849.jpg",
      "/images/437/apartamento-numero-03-16723606089757.jpg",
      "/images/437/apartamento-numero-03-16723606088479.jpg",
      "/images/437/apartamento-numero-03-16723606085984.jpg",
      "/images/437/apartamento-numero-03-16723604970046.jpg",
      "/images/437/apartamento-numero-03-1672360610449.jpg",
      "/images/437/apartamento-numero-03-1672360609389.jpg",
      "/images/437/apartamento-numero-03-1672360609781.jpg"
    ],
    description: "Capacidade para até 5 pessoas, 200m da Praia Grande de Ubatuba."
  },
  {
    id: 4,
    name: "Apartamento 04",
    location: "Praia Grande",
    price: "sob consulta",
    bedrooms: 5,
    bathrooms: 2,
    area: 45,
    image: "/images/438/apartamento-numero-04-16723608271995.jpg",
    images: [
      "/images/438/apartamento-numero-04-1672360990965.jpg",
      "/images/438/apartamento-numero-04-16723609904727.jpg",
      "/images/438/apartamento-numero-04-16723609907946.jpg",
      "/images/438/apartamento-numero-04-16723609910544.jpg",
      "/images/438/apartamento-numero-04-16723609911511.jpg",
      "/images/438/apartamento-numero-04-16723609912109.jpg",
      "/images/438/apartamento-numero-04-16723609913213.jpg",
      "/images/438/apartamento-numero-04-16723609914136.jpg",
      "/images/438/apartamento-numero-04-16723609914927.jpg",
      "/images/438/apartamento-numero-04-16723609918176.jpg"
    ],
    description: "Capacidade para até 5 pessoas, 200m da Praia Grande de Ubatuba."
  },
  {
    id: 5,
    name: "Apartamento 05",
    location: "Praia Grande",
    price: "sob consulta",
    bedrooms: 3,
    bathrooms: 2,
    area: 45,
    image: "/images/439/apartamento-numero-05-16723612769863.jpg",
    images: [
      "/images/439/apartamento-numero-05-16723612769395.jpg",
      "/images/439/apartamento-numero-05-16723612770891.jpg",
      "/images/439/apartamento-numero-05-16723612772066.jpg",
      "/images/439/apartamento-numero-05-16723612773337.jpg",
      "/images/439/apartamento-numero-05-16723612763875.jpg",
      "/images/439/apartamento-numero-05-16723612765275.jpg",
      "/images/439/apartamento-numero-05-16723612766852.jpg",
      "/images/439/apartamento-numero-05-16723612768017.jpg",
      "/images/439/apartamento-numero-05-16723612768907.jpg",
      "/images/439/apartamento-numero-05-16723612774832.jpg",
      "/images/439/apartamento-numero-05-16723612775868.jpg",
      "/images/439/apartamento-numero-05-16723612776973.jpg",
      "/images/439/apartamento-numero-05-16723612777532.jpg",
      "/images/439/apartamento-numero-05-16723612778069.jpg"
    ],
    description: "Capacidade para até 5 pessoas, 200m da Praia Grande de Ubatuba."
  },
  {
    id: 6,
    name: "Apartamento 06",
    location: "Praia Grande",
    price: "sob consulta",
    bedrooms: 3,
    bathrooms: 2,
    area: 45,
    image: "/images/440/apartamento-numero-06-16723614636755.jpg",
    images: [
      "/images/440/apartamento-numero-06-1672361537014.jpg",
      "/images/440/apartamento-numero-06-1672361537298.jpg",
      "/images/440/apartamento-numero-06-16723615363635.jpg",
      "/images/440/apartamento-numero-06-16723615364119.jpg",
      "/images/440/apartamento-numero-06-16723615364602.jpg",
      "/images/440/apartamento-numero-06-16723615365062.jpg",
      "/images/440/apartamento-numero-06-16723615374043.jpg",
      "/images/440/apartamento-numero-06-16723615374504.jpg",
      "/images/440/apartamento-numero-06-16723615375567.jpg",
      "/images/440/apartamento-numero-06-16723615376898.jpg",
      "/images/440/apartamento-numero-06-16723615378107.jpg",
      "/images/440/apartamento-numero-06-16723615369674.jpg",
      "/images/440/apartamento-numero-06-16723615368792.jpg",
      "/images/440/apartamento-numero-06-16723615367643.jpg",
      "/images/440/apartamento-numero-06-16723615367176.jpg",
      "/images/440/apartamento-numero-06-16723615366048.jpg",
      "/images/440/apartamento-numero-06-16723615365558.jpg",
      "/images/440/apartamento-numero-06-16723615363156.jpg",
      "/images/440/apartamento-numero-06-16723615360622.jpg",
      "/images/440/apartamento-numero-06-1672361537215.jpg"
    ],
    description: "Estúdio perfeito para casais ou viajantes."
  },
  {
    id: 7,
    name: "Casa para até 15 pessoas",
    location: "Praia Grande",
    price: "sob consulta",
    bedrooms: 10,
    bathrooms: 2,
    area: 70,
    image: "/images/441/casa-para-ate-15-pessoas-16723617851768.jpg",
    images: [
      "/images/441/casa-para-ate-15-pessoas-1672361860363.jpg",
      "/images/441/casa-para-ate-15-pessoas-1672361860594.jpg",
      "/images/441/casa-para-ate-15-pessoas-16723618598128.jpg",
      "/images/441/casa-para-ate-15-pessoas-16723618599086.jpg",
      "/images/441/casa-para-ate-15-pessoas-16723618600272.jpg",
      "/images/441/casa-para-ate-15-pessoas-16723618601587.jpg",
      "/images/441/casa-para-ate-15-pessoas-16723618602716.jpg",
      "/images/441/casa-para-ate-15-pessoas-16723618604537.jpg",
      "/images/441/casa-para-ate-15-pessoas-16723618605427.jpg",
      "/images/441/casa-para-ate-15-pessoas-16723618606772.jpg",
      "/images/441/casa-para-ate-15-pessoas-16723618607582.jpg",
      "/images/441/casa-para-ate-15-pessoas-16723618608405.jpg",
      "/images/441/casa-para-ate-15-pessoas-16723618609373.jpg",
      "/images/441/casa-para-ate-15-pessoas-16723618610667.jpg",
      "/images/441/casa-para-ate-15-pessoas-16723618611475.jpg",
      "/images/441/casa-para-ate-15-pessoas-16723618612425.jpg",
      "/images/441/casa-para-ate-15-pessoas-16723618613327.jpg",
      "/images/441/casa-para-ate-15-pessoas-16723618613945.jpg",
      "/images/441/casa-para-ate-15-pessoas-16723618614953.jpg"
    ],
    description: "Exelente casa para temporada, acomoda até 15 pessoas."
  }
];

export default function Home() {
  const [selectedProperty, setSelectedProperty] = useState<Property | null>(null);
  const [galleryOpen, setGalleryOpen] = useState(false);

  const openGallery = (property: Property) => {
    setSelectedProperty(property);
    setGalleryOpen(true);
  };

  const closeGallery = () => {
    setGalleryOpen(false);
    setSelectedProperty(null);
  };

  return (
    <div className="min-h-screen flex flex-col bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white shadow-sm">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <img src="images/favicon.png" width="10%" alt="" />
          <nav className="hidden md:flex gap-8">
            <a href="#properties" className="text-foreground hover:text-accent transition">
              Imóveis
            </a>
            <a href="#contact" className="text-foreground hover:text-accent transition">
              Contato
            </a>
          </nav>
        </div>
      </header>

      {/* Hero Section 
      <section className="relative h-96 md:h-[500px] bg-gradient-to-r from-accent to-blue-600 overflow-hidden">
        <div className="absolute inset-0 bg-black/30"></div>
        <div className="relative container mx-auto px-4 h-full flex flex-col justify-center items-center text-center text-white">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 font-playfair">Encontre seu Refúgio em Ubatuba</h2>
          <p className="text-lg md:text-xl mb-8 max-w-2xl">
            Imóveis de qualidade para locação em um dos destinos mais procurados do litoral paulista.
          </p>
          <Button size="lg" className="bg-white text-accent hover:bg-gray-100">
            Explorar Imóveis
          </Button>
        </div>
      </section>*/}

      {/* Properties Section */}
      <section id="properties" className="py-10 md:py-10 bg-background">
        <div className="properties container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 font-playfair text-foreground">
              Nossos Imóveis
            </h2>
            <p className="text-muted-foreground text-lg">
              Seleção de propriedades disponíveis para locação
            </p>
          </div>

          <div className="property grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {properties.map((property) => (
              <div
                key={property.id}
                className="bg-card rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300"
              >
                {/* Property Image */}
                <div className="relative h-48 overflow-hidden bg-muted group">
                  <img
                    src={property.image}
                    alt={property.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  {/* Gallery Button Overlay */}
                  <button
                    onClick={() => openGallery(property)}
                    className="absolute inset-0 bg-black/0 group-hover:bg-black/40 flex items-center justify-center transition-all duration-300"
                  >
                    <div className="bg-white/90 hover:bg-white text-accent p-3 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <ImageIcon className="w-5 h-5" />
                    </div>
                  </button>
                  {/* Image Count Badge */}
                  <div className="absolute top-2 right-2 bg-accent text-white px-3 py-1 rounded-full text-xs font-semibold">
                    {property.images.length} fotos
                  </div>
                </div>

                {/* Property Info */}
                <div className="p-5">
                  <h3 className="text-lg font-bold text-foreground mb-2">{property.name}</h3>

                  <div className="flex items-center text-muted-foreground text-sm mb-4">
                    <MapPin className="w-4 h-4 mr-2 text-accent" />
                    {property.location}
                  </div>

                  <p className="description text-sm text-muted-foreground mb-4">{property.description}</p>

                  {/* Features */}
                  <div className="grid grid-cols-3 gap-3 mb-4 py-3 border-y border-border">
                    <div className="text-center">
                      <Bed className="w-5 h-5 mx-auto mb-1 text-accent" />
                      <span className="text-xs text-muted-foreground">{property.bedrooms} Quartos</span>
                    </div>
                    <div className="text-center">
                      <Bath className="w-5 h-5 mx-auto mb-1 text-accent" />
                      <span className="text-xs text-muted-foreground">{property.bathrooms} Banheiros</span>
                    </div>
                    <div className="text-center">
                      <Maximize2 className="w-5 h-5 mx-auto mb-1 text-accent" />
                      <span className="text-xs text-muted-foreground">{property.area} m²</span>
                    </div>
                  </div>

                  {/* Price and CTA */}
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xl font-bold text-accent">{property.price}</span>
                    <Button 
                      size="sm" 
                      className="bg-accent text-white hover:bg-blue-700"
                      onClick={() => openGallery(property)}
                    >
                      Ver Fotos
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-16 md:py-24 bg-accent text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-8 font-playfair">Entre em Contato</h2>
          <p className="text-lg mb-8 opacity-90">
            Tem dúvidas? Fale conosco para mais informações sobre nossos imóveis.
          </p>
          <div className="flex flex-col md:flex-row justify-center gap-8 mb-8">
            <div className="flex items-center justify-center gap-3">
              <Phone className="w-6 h-6" />
              <span className="text-lg">(12) 99705-5558 - (12) 99156-4838</span>
            </div>
            <div className="flex items-center justify-center gap-3">
              <Mail className="w-6 h-6" />
              <span className="text-lg">reservas@alugueisubatuba.com.br</span>
            </div>
          </div>
          <Button size="lg" className="bg-white text-accent hover:bg-gray-100">
            Enviar Mensagem
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-foreground text-white py-8">
        <div className="container mx-auto px-4 text-center">
          <p>&copy; 2025 Aluguéis Ubatuba. Todos os direitos reservados.</p>
        </div>
      </footer>

      {/* Image Gallery Modal */}
      {selectedProperty && (
        <ImageGallery
          images={selectedProperty.images}
          title={selectedProperty.name}
          isOpen={galleryOpen}
          onClose={closeGallery}
        />
      )}

      {/* WhatsApp Floating Button */}
      <WhatsAppButton phoneNumber="5512991564838" />
    </div>
  );
}
