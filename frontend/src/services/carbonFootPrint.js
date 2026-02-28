const generateFootPrintTag = (footprint) => {
if (footprint < 10) return "Ultra Low Impact";
if (footprint < 20) return "Eco-Friendly";
if (footprint < 35) return "Low Emission";
if (footprint < 50) return "Moderate Emission";
return "High Carbon Impact";
};

export default generateFootPrintTag;