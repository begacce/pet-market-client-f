import React from "react";

function App() {
  const examplePets = [
    { id: 1, name: "Karabaş", type: "Köpek", price: "500€" },
    { id: 2, name: "Pamuk", type: "Kedi", price: "300€" },
    { id: 3, name: "Çiko", type: "Kuş", price: "50€" }
  ];

  return (
    <div style={{ fontFamily: "Arial, sans-serif", padding: "20px" }}>
      <header style={{ textAlign: "center", marginBottom: "30px" }}>
        <h1 style={{ color: "#4CAF50" }}>🐾 Pet Market</h1>
        <p>Hayvan alım satım platformuna hoş geldiniz.</p>
        <button style={{
          padding: "10px 20px",
          fontSize: "16px",
          cursor: "pointer",
          borderRadius: "8px",
          backgroundColor: "#FF5722",
          color: "white",
          border: "none",
          marginTop: "10px"
        }}>Yeni İlan Oluştur</button>
      </header>

      <section style={{ display: "flex", gap: "20px", flexWrap: "wrap", justifyContent: "center" }}>
        {examplePets.map(pet => (
          <div key={pet.id} style={{
            border: "1px solid #ccc",
            borderRadius: "10px",
            padding: "15px",
            width: "200px",
            textAlign: "center",
            boxShadow: "0 4px 6px rgba(0,0,0,0.1)"
          }}>
            <h2>{pet.name}</h2>
            <p>{pet.type}</p>
            <p style={{ fontWeight: "bold" }}>{pet.price}</p>
            <button style={{
              padding: "5px 10px",
              borderRadius: "5px",
              backgroundColor: "#4CAF50",
              color: "white",
              border: "none",
              cursor: "pointer"
            }}>İlanı Gör</button>
          </div>
        ))}
      </section>
    </div>
  );
}

export default App;
