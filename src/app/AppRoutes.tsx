import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Layout } from "./layout";
import { UserMePage } from "../pages/userMe";
import { AboutUsPage } from "../pages/aboutUs";
import { HomePage } from "../pages/home";
import { NotFoundPage } from "../pages/notFound";
import { AuthLayout } from "./auth-layout";

export function AppRoutes() {
	return (
		<BrowserRouter>
			<Routes>
				<Route path="/auth" element={<AuthLayout />}>
					{/* <Route path="login" element={<LoginPage />} />
					<Route path="registration" element={<RegistrationPage />} />
					<Route path="registration/go" element={<RegistrationGoPage />} />
					<Route path="recovery" element={<RecoveryPage />} />
					<Route path="recovery:code" element={<RecoveryCodePage />} />
					<Route path="recovery/success" element={<RecoverySuccessPage />} /> */}
				</Route>
				<Route path="/" element={<Layout />}>
					<Route path="" element={<HomePage />} />
					<Route path="about" element={<AboutUsPage />} />
					<Route path="*" element={<NotFoundPage/>} />
				</Route>
			</Routes>
		</BrowserRouter>
	);
}
