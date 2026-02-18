// src/pages/About.jsx
const About = () => {
  const aboutTexts = [
    `At Green Store, we believe that plants are more than just decoration—they are a source of life, peace, and happiness. Every leaf, every stem, and every bloom carries a story of growth, care, and connection with nature.`,

    `Our journey began with a simple love for greenery and a desire to bring nature closer to people’s homes and workspaces. We understand how a single plant can brighten a room, lift your mood, and create a calm, refreshing environment. That’s why we carefully select healthy, high-quality plants that are easy to care for and suitable for both beginners and plant lovers.`,

    `We are committed to providing not only beautiful plants but also reliable guidance, honest service, and a pleasant shopping experience. Whether you are starting your first plant or building a full indoor garden, we are here to support you at every step.`,

    `At Green Store, we don’t just sell plants—we help you grow a greener, healthier, and more peaceful life.`,

    // New food-related content
    `Beyond greenery, we are passionate about healthy living and nutrition. We provide tips on incorporating fresh herbs, fruits, and edible plants into your daily meals, so you can enjoy the benefits of nature in your diet.`,

    `From growing your own basil, mint, or microgreens to discovering new plant-based recipes, Green Store encourages a lifestyle where food and plants work together to enhance your well-being.`,

    `We believe that a plant-friendly diet not only supports personal health but also contributes to a sustainable planet. By choosing seasonal, locally-grown foods and embracing plant-based meals, you’re making a positive impact on the environment.`
  ];

  return (
    <section
      style={{
        maxWidth: '900px',
        margin: '40px auto',
        padding: '20px',
        backgroundColor: '#f9fdf7',
        borderRadius: '12px',
        boxShadow: '0 6px 18px rgba(0,0,0,0.1)',
        fontFamily: 'Arial, Helvetica, sans-serif',
        lineHeight: '1.7',
        color: '#333',
      }}
    >
      <h1
        style={{
          textAlign: 'center',
          color: '#2d6a4f',
          fontSize: '2.5rem',
          marginBottom: '30px',
        }}
      >
        About Us
      </h1>
      <div>
        {aboutTexts.map((text, i) => (
          <p
            key={i}
            style={{
              marginBottom: '20px',
              fontSize: '1.1rem',
              paddingLeft: '10px',
              borderLeft: '4px solid #95d5b2',
            }}
          >
            {text}
          </p>
        ))}
      </div>
    </section>
  );
};

export default About;
