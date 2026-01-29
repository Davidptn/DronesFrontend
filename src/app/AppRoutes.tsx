import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Layout } from "./layout";
import { UserMePage } from "../pages/userMe";
import { AboutUsPage } from "../pages/aboutUs";
import { HomePage } from "../pages/home";

export function AppRoutes() {
	return (
		<BrowserRouter>
			<Routes>
				<Route path="/" element={<Layout />}>
					<Route path="" element={<HomePage />} />
				</Route>
			</Routes>
		</BrowserRouter>
	);
}
