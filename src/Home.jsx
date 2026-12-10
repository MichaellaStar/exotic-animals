
export default function Home() {
  return (
    <div>
      <h1 className="my-border2">ExotiCritters</h1>
      <Profile />
      <Profile2 />
      <Profile3 />
      <Profile4 />
      <p>Exotic Animals</p>
      <p>Welcome to our exotic animal sanctuary!</p>
      <p>Explore our collection of rare and fascinating creatures.</p>
      <p>Join us in our mission to protect and preserve these amazing animals.</p>
      <p>Learn more about our efforts and how you can get involved.</p>
      <p>Thank you for visiting our sanctuary!</p>
      <p>We hope to see you again soon!</p>
      <p>Follow us on social media for the latest updates and events.</p>
      <p>Subscribe to our newsletter for exclusive content and offers.</p>
      <p>Contact us with any questions or inquiries.</p>
      
    </div>
  )
}

function Profile() {
  return (
    <>
    <img className="my-border" src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTgbNqrMPwxMoGxL0NleBU7PKv91bMqCoYOiQ63KbtLOQ&s=10" alt="User profile" width={100} height={100} />
    </>
  );
}

function Profile2() {
  return (
    <>
<img className="my-border" src="https://www.tortoisetown.com/wp-content/uploads/2021/07/sugar-glider-lifespan-1.jpeg" alt="Sugar Glider" width={100} height={100} />
    </>
  );
}

function Profile3() {
  return (
    <>
<img className="my-border" src="https://thumb.wikimedia.org/wikipedia/commons/thumb/9/98/Bartagame_%28fcm%29.jpg/1280px-Bartagame_%28fcm%29.jpg?utm_source=en.wikipedia.org&utm_campaign=index&utm_content=thumbnail" alt="Bearded Dragon" width={100} height={100} />
    </>
  );
}

function Profile4() {
  return (
    <>
<img className="my-border" src="https://assets.worldwildlife.org/www-prd/images/wwfcmsprodimagesAxolotl_WWsummer2.width-800.format-webp.webp" alt="Axolotl" width={100} height={100} />
    </>
  );
}