import { useParams } from "react-router";

function MovieDetail() {
    const { movieId } = useParams();
    return (
        <div>
            <h1>MovieDetail</h1>
            <p>Movie ID: {movieId}</p>
        </div>
    );
}

export default MovieDetail;