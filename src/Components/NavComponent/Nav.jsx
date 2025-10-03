import './Nav.css'

export default function Nav({children}){
    return(
        <>
            <nav class="navbar bg-body-tertiary">
                <div class="container-fluid">
                    <a class="navbar-brand" href="#">{children}</a>
                </div>
            </nav>
        </>
    );
}