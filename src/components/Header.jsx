import NavLink from "./shared/NavLink"

const Header = () => {
    return (
        <header>
            <div className="container header-content">
                <div className="logo">Travel<span>Scape</span></div>
                <nav>
                    <ul>
                        <NavLink link={"index.html"} title={"Home"} key={1}/>
                        <NavLink link={"destinations.html"} title={"Destinations"} key={2}/>
                        <NavLink link={"#contact"} title={"Contact"} key={3}/>
                       {/*  <NavLink link={"#contact"} title={"New"} key={4}/> */}
                    </ul>
                </nav>
            </div>
        </header>
    )
}

export default Header