import { Layout } from "@/components/layout/Layout";
import { Helmet } from "react-helmet-async";

const Privacy = () => (
  <Layout>
    <Helmet>
      <title>Privacy Policy - PestX India</title>
      <meta
        name="description"
        content="Read the privacy policy for PestX India covering how we collect and use data."
      />
    </Helmet>
    <div className="container mx-auto px-4 py-16">
      <h1 className="text-3xl font-bold mb-6">Privacy Policy</h1>
      <p className="text-muted-foreground">
        This is a placeholder privacy policy. Replace with your actual policy text.
      </p>
    </div>
  </Layout>
);

export default Privacy;
