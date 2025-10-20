import { useState } from "react";

const AddMovie = ({ addMovie }) => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [poster, setPoster] = useState("");
  const [rating, setRating] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    addMovie({ title, description, poster, rating: Number(rating) });
    setTitle(""); setDescription(""); setPoster(""); setRating("");
  };

  return (
    <form onSubmit={handleSubmit} className="add-movie">
      <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Titre" required />
      <input value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Description" required />
      <input value={poster} onChange={(e) => setPoster(e.target.value)} placeholder="URL Affiche" required />
      <input type="number" value={rating} onChange={(e) => setRating(e.target.value)} placeholder="Note" min="1" max="5" required />
      <button type="submit">Ajouter Film</button>
    </form>
  );
};

export default AddMovie;