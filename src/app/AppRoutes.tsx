import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Layout } from "./layout";
import { UserMePage } from "../pages/userMe";
import { AboutUsPage } from "../pages/aboutUs";
import { HomePage } from "../pages/home";
import { NotFoundPage } from "../pages/notFound";
import { CatalogPage } from "../pages/catalog";

export function AppRoutes() {
	return (
		<BrowserRouter>
			<Routes>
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
