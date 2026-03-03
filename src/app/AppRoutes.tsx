import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Layout, ModalCart } from "./layout";
import { AboutUsPage, HomePage, LoginPage, NotFoundPage, RecoveryCodePage, RecoveryPage, RecoverySuccessPage, RegistrationPage, RegistrationSuccess, CatalogPage } from "../pages";
import { ScrollToTop } from "./scrollToTop";
import { AuthLayout } from "./auth-layout";


export function AppRoutes() {
	return (
		<BrowserRouter>
			<ScrollToTop></ScrollToTop>
			<Routes>
				<Route path="/auth" element={<AuthLayout />}>
					<Route path="login" element={<LoginPage />} />
					<Route path="registration" element={<RegistrationPage />} />
					<Route
						path="registration/success"
						element={<RegistrationSuccess />}
					/>
					<Route path="recovery" element={<RecoveryPage />} />
					<Route
						path="recovery/success"
						element={<RecoverySuccessPage />}
					/>
					<Route
						path="recovery/:code"
						element={<RecoveryCodePage />}
					/>
				</Route>
				<Route path="/" element={<Layout />}>
					<Route path="" element={<HomePage />} />
					<Route path="about" element={<AboutUsPage />} />
					<Route path="catalog" element={<CatalogPage />} />
					<Route path="*" element={<NotFoundPage/>} />
				</Route>
			</Routes>
		</BrowserRouter>
	);
}
