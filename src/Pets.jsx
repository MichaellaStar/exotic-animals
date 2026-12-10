export default function Pets() {
      return (
        <div className="pets-page">
        <h1>Meet the Animals</h1>
        <p className="page-intro">
            Learn about different exotic animals and
            what it takes to properly care for them.
        </p>
        <div className="pet-container">

            <div className="pet-card">
            <div className="pet-icon">🦔</div>
            <h2>Hedgehog</h2>
            <p>
                Hedgehogs are small animals covered
                in protective spines. They are usually
                active at night.
            </p>
            <h3>How to Care for Them</h3>
            <p>
                They need a secure enclosure, a
                suitable temperature, a balanced
                diet, and regular veterinary care.
            </p>
            </div>

            <div className="pet-card">
            <div className="pet-icon">🦎</div>
            <h2>Bearded Dragon</h2>
            <p>
                Bearded dragons are friendly-looking
                lizards that come from Australia.
            </p>
            <h3>How to Care for Them</h3>
            <p>
                They need a properly set up habitat,
                UVB lighting, temperature control,
                and a balanced diet.
            </p>
            </div>

            <div className="pet-card">
            <div className="pet-icon">🦎</div>
            <h2>Axolotl</h2>
            <p>
                Axolotls are aquatic amphibians
                known for their unique appearance
                and ability to regrow body parts.
            </p>
            <h3>How to Care for Them</h3>
            <p>
                They need a properly cycled aquarium,
                clean cool water, suitable filtration,
                and regular water testing.
            </p>
            </div>

            <div className="pet-card">
            <div className="pet-icon">🐿️</div>
            <h2>Sugar Glider</h2>
            <p>
                Sugar gliders are small, social
                marsupials that can glide between
                trees.
            </p>
            <h3>How to Care for Them</h3>
            <p>
                They need plenty of space, social
                companionship, enrichment, and a
                carefully balanced diet.
            </p>
            </div>

        </div>

        <p className="pet-warning">
            Remember: Exotic animals have special needs.
            Always research local laws and consult an
            exotic-animal veterinarian before adopting.
        </p>
        </div>
  );
}

