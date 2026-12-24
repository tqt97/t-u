import type {NextConfig} from "next";
const config:NextConfig={
 poweredByHeader:false,
 async headers(){return [{source:"/:path*",headers:[{key:"Permissions-Policy",value:"geolocation=(), microphone=(), camera=(self), payment=()"},{key:"Referrer-Policy",value:"no-referrer"},{key:"X-Content-Type-Options",value:"nosniff"},{key:"X-Frame-Options",value:"DENY"}]},{source:"/api/:path*",headers:[{key:"Cache-Control",value:"no-store"}]}]}
};
export default config;
