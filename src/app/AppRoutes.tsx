import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Layout } from "./layout";
import { UserMePage } from "../pages/userMe";
import { AboutUsPage } from "../pages/aboutUs";
import { HomePage } from "../pages/home";
import { NotFoundPage } from "../pages/notFound";
import { CatalogPage } from "../pages/catalog";
import { LoginPage } from "../pages/login";
import { RegistrationPage } from "../pages/registration";
import { RecoveryPage } from "../pages/recovery";
import { RecoveryCodePage } from "../pages/recoveryCode";
import { RecoverySuccessPage } from "../pages/recoverySuccess";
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
					<Route path="registration/success" element={<RegistrationPage />} />
					<Route path="recovery" element={<RecoveryPage />} />
					<Route path="recovery:code" element={<RecoveryCodePage />} />
					<Route path="recovery/success" element={<RecoverySuccessPage />} />
				</Route>
				<Route path="/" element={<Layout />}>
					<Route path="" element={<HomePage />} />
					<Route path="about" element={<AboutUsPage />} />
					<Route path="*" element={<NotFoundPage/>} />
					<Route path="catalog" element={<CatalogPage />} />
				</Route>
			</Routes>
		</BrowserRouter>
	);
}
