import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

import FAQs from "./Content/FAQs/Faq";
import AboutWebsite from "./Content/AboutWebsite/AboutWebsite";
import Home from "./Content/Home/Home";
import Assistance from "./Content/Assistance/Assistance";
import Contactus from "./Content/ContactUs/ContactUs";
import SocialLinks from "./Content/SocialLinks/SocialLinks";

export default function ContentManagement() {
   
  return (
    <div className="space-y-6">

      <Tabs defaultValue="home" className="space-y-4">
        <TabsList>
          <TabsTrigger value="home">Home</TabsTrigger>
          <TabsTrigger value="assistance">Assistance</TabsTrigger>
          <TabsTrigger value="faqs">FAQs</TabsTrigger>
          <TabsTrigger value="about">About Website</TabsTrigger>
          <TabsTrigger value="contactus">Contact Us</TabsTrigger>
          <TabsTrigger value="sociallinks">Social Links</TabsTrigger>
        </TabsList>

        {/* === HOME === */}
        <TabsContent value="home" className="space-y-4">
          <Home/>
        </TabsContent>


        {/* === ASSISTANCE === */}
        <TabsContent value="assistance" className="space-y-4">
          <Assistance/>
        </TabsContent>

        {/* === FAQS === */}
        <TabsContent value="faqs" className="space-y-4">
           <FAQs/>
        </TabsContent>


        {/* === ABOUT === */}
        <TabsContent value="about" className="space-y-4">
          <AboutWebsite/>
        </TabsContent>

        {/* === CONTACT US === */}
        <TabsContent value="contactus" className="space-y-4">
          <Contactus/>
        </TabsContent>

        <TabsContent value="sociallinks" className="space-y-4">
          <SocialLinks/>
        </TabsContent>

      </Tabs>
    </div>
  );
}
