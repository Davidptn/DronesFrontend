import { useState } from "react";
import { Outlet } from "react-router-dom";
import { Header } from "../header/Header";
import { Modal } from "../../shared/ui/Modal/modal";
import { ModalCart } from "../layout/modalCart/modalCart";
import { Main } from "../main/Main";

export function AuthLayout() {
    const [isCartOpen, setIsCartOpen] = useState(false);
	const toggleCart = (e: React.MouseEvent) => {
		e.stopPropagation();
		setIsCartOpen(prev => !prev);
	};

    return (
        <>
            <Header onCartOpen={(e) => setIsCartOpen(!isCartOpen)} />
            
            <Main>
                <Outlet />
            </Main>

            <Modal isOpen={isCartOpen} onClose={() => setIsCartOpen(false)}>
                <ModalCart />
            </Modal>
        </>
    );
}
