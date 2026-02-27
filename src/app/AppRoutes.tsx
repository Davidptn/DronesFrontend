import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Layout } from "./layout";
import { AuthLayout } from "./auth-layout";
import {
	AboutUsPage,
	HomePage,
	LoginPage,
	NotFoundPage,
	RecoveryCodePage,
	RecoveryPage,
	RecoverySuccessPage,
	RegistrationPage,
	RegistrationSuccess,
	ContactsPage,
	ProductPage
} from "../pages";

import { ScrollToTop } from "./scrollToTop";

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
					<Route path="contacts" element={<ContactsPage />} />
					<Route path="*" element={<NotFoundPage/>} />
					 <Route path="products/:id" element={<ProductPage />} />
				</Route>
			</Routes>
		</BrowserRouter>
	);
}
