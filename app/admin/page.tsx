// "use client";
// import dynamic from "next/dynamic";
// // import { redirect } from "next/navigation";
// import App from "./app";

// // import { isAdmin } from "@/lib/admin";
// // import { Admin } from "react-admin";

// const App = dynamic(() => import("./app"), { ssr: false });

// const AdminPage = () => {
// //   if (!isAdmin()) {
// //     redirect("/");
// //   }

//   return ( 
//     <App />
//   );
// };
 
// export default AdminPage;
"use client";

import dynamic from "next/dynamic";

const AdminApp = dynamic(() => import("./app"), { ssr: false });

export default function AdminPage() {
  return <AdminApp />;
}
