import DishList from "../../components/auth/Dishes/DishList";
import HomeHeader from "../../components/HomeHeader/HomeHeader";

function homePage(){

    return (<div>
        <HomeHeader/>
        <DishList/>
    </div>);
}

export default homePage;