import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Layout } from "./layout";
import { AuthLayout } from "./auth-layout";
import { AboutUsPage, LoginPage, NotFoundPage, RecoveryCodePage, RecoveryPage, RecoverySuccessPage, RegistrationPage, ProductPage } from "../pages";
import { ScrollToTop } from "./scrollToTop";

export function AppRoutes() {
	return (
		<BrowserRouter>
			<ScrollToTop></ScrollToTop>
			<Routes>
				<Route path="/auth" element={<AuthLayout />}>
					<Route path="login" element={<LoginPage />} />
					<Route path="registration" element={<RegistrationPage />} />
					<Route path="registration/success" element={<RegistrationPage />} />
					<Route path="recovery" element={<RecoveryPage />} />
					<Route path="recovery:code" element={<RecoveryCodePage />} />
					<Route path="recovery/success" element={<RecoverySuccessPage />} />
				</Route>
				<Route path="/" element={<Layout />}>
					<Route path="about" element={<AboutUsPage />} />
					<Route path="*" element={<NotFoundPage/>} />
					 <Route path="products/:id" element={<ProductPage />} />
				</Route>
			</Routes>
		</BrowserRouter>
	);
}
