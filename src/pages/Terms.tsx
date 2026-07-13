import { Layout } from "@/components/layout/Layout";
import { Helmet } from "react-helmet-async";

const Terms = () => (
  <Layout>
    <Helmet>
      <title>Terms of Service - PestX India</title>
      <meta
        name="description"
        content="View the terms of service for using PestX India's website and services."
      />
    </Helmet>
    <div className="container mx-auto px-4 py-16">
      <h1 className="text-3xl font-bold mb-6">Terms of Service</h1>
      <p className="text-muted-foreground">
        This is a placeholder terms of service. Replace with your actual terms.
      </p>
    </div>
  </Layout>
);

export default Terms;
