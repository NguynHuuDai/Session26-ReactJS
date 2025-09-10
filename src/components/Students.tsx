import { useParams } from "react-router-dom";

function Student() {
  const { name } = useParams<{ name: string }>();

  return (
    <div>
      <h2>Student Detail</h2>
      <p>Name = {name}</p>
    </div>
  );
}

export default Student;
