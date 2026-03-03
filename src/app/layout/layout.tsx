import { Outlet } from "react-router-dom";
import { Footer } from "../footer";
import { Header } from "../header";
import { Main } from "../main";
import { Modal } from "../../shared/ui/Modal";
import { ModalCart } from "./modalCart";
import { useState } from "react";

export function Layout() {
    const [isCartOpen, setIsCartOpen] = useState(false);
	const toggleCart = (e: React.MouseEvent) => {
		e.stopPropagation();
		setIsCartOpen(prev => !prev);
	};

    return (
        <>
			<Header onCartOpen={toggleCart} />
            <Main>
				<Outlet />
			</Main>
            <Footer />

            <Modal 
                isOpen={isCartOpen} 
                onClose={() => setIsCartOpen(false)}
                doCloseOnClickOutside={true}
            >
                <ModalCart />
            </Modal>
        </>
    );
}
