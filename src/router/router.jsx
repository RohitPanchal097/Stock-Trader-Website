import { createBrowserRouter } from "react-router";
import Home from "../pages/Home/Home";
import App from "../App";
import AboutUs from "../pages/AboutUs/AboutUs";
import PremiumTelegram from "../pages/Services/PremiumTelegram/PremiumTelegram";
import Services from "../pages/Services/Services";
import McxCommodity from "../pages/Services/McxCommodity/McxCommodity";
import IntradayLakhpatiWebinar from "../pages/Services/IntradayLakhpatiWebinar/IntradayLakhpatiWebinar";
import ResearchContainer from "../pages/researchReports/ResearchContainer";
import ComplianceContainer from "../pages/complience/ComplianceContainer";
import ContactUs from "../pages/contactUs/ContactUs";
import More from "../pages/More/More";
import Disclaimer from "../pages/More/Disclaimer";
import Pricing from "../pages/More/Pricing";
import InvestorCharter from "../pages/More/InvestorCharter";
import ComplaintBoard from "../pages/More/ComplaintBoard";
import RefundPolicy from "../pages/More/RefundPolicy";
import TermsAndConditions from "../pages/More/TermsAndConditions";
import PrivacyPolicy from "../pages/More/PrivacyPolicy";
import CustomerGrievances from "../pages/More/CustomerGrievances";
import SebiTerms from "../pages/More/SebiTerms";
const router = createBrowserRouter([
    { 
        path: "/", element: <App/> ,
        children:[
            {
                path: "/home",
                element: <Home/>,
            },
            {
                path: "/about-us",
                element: <AboutUs/>
            },
            {
                path: "/services",
                element: <Services/>,
                children:[
                    {
                        path: "premium-telegram-channel",
                        element:<PremiumTelegram/>
                    },
                    {
                        path:"mcx-commodity",
                        element:<McxCommodity/>
                    },
                    {
                        path:"intraday-lakhpati-webinar",
                        element:<IntradayLakhpatiWebinar/>
                    }
                ]
            },
            {
                path: "/research-reports",
                element:<ResearchContainer/>
            },
            {
                path:"/compliance",
                element:<ComplianceContainer/>,
            },
            {
                path:"/contact-us",
                element:<ContactUs/>,
            },
            {
                path:"/more",
                element:<More/>,
                children:
                [
                    {
                        path:"/disclaimer",
                        element:<Disclaimer/>
                    },
                    {
                        path:"/pricing",
                        element:<Pricing/>,

                    },
                    {
                        path:"/investor-charter",
                        element:<InvestorCharter/>
                    },
                    {
                        path:"/complaint-board",
                        element:<ComplaintBoard/>,
                    },
                    {
                        path:"/refund-policy",
                        element:<RefundPolicy/>,
                    },
                    {
                        path:"/terms-and-conditions",
                        element:<TermsAndConditions/>,
                    },
                    {
                        path:"/privacy-policy",
                        element:<PrivacyPolicy/>,
                    },
                    {
                        path:"/customer-grievance",
                        element:<CustomerGrievances/>,

                    },
                    {
                        path:"/sebi-terms-and-conditions",
                        element:<SebiTerms/>
                    }
                ]
            },
        ]
          
         
        
    }]);


    export default router;
