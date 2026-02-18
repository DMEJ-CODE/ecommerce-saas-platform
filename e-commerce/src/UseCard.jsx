import './index.css'
import './App.css'


function UserCard({ name, profession, image }) {
    return (
        <>

            <div class="card glass">
                <img class="image-card" src={image} alt="" width="90%" height="65%" />
                <div class="div-info">
                    <h3>{name}</h3>
                    <h4>{profession}</h4>
                    <button class="btn">contact me</button>

                </div>
            </div>

        </>
    )
}
export default UserCard