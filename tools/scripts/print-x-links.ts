const BASE_URL = "https://koteihi-zero.com/start";

const campaignPresets = {
  pinned: "x_fast_start",
  utilities: "x_utilities_reset",
  internet: "x_internet_move",
  phone: "x_phone_reset",
  card: "x_card_setup",
  investment: "x_invest_after_cut",
} as const;

type CampaignPresetKey = keyof typeof campaignPresets;

function buildTrackedStartUrl(campaign: string, content: string) {
  const params = new URLSearchParams({
    utm_source: "x",
    utm_medium: "social",
    utm_campaign: campaign,
    utm_content: content,
  });

  return `${BASE_URL}?${params.toString()}`;
}

function getArg(flag: string) {
  const index = process.argv.indexOf(flag);

  if (index === -1) {
    return undefined;
  }

  return process.argv[index + 1];
}

const preset = getArg("--preset") as CampaignPresetKey | undefined;
const campaign = getArg("--campaign");
const content = getArg("--content");

if (campaign || content) {
  const resolvedCampaign =
    campaign ?? (preset ? campaignPresets[preset] : campaignPresets.pinned);
  const resolvedContent = content ?? "post01";

  console.log(buildTrackedStartUrl(resolvedCampaign, resolvedContent));
  process.exit(0);
}

console.log("Fixed Post");
console.log(buildTrackedStartUrl(campaignPresets.pinned, "pinned01"));
console.log("");
console.log("Theme Routes");

(
  Object.entries(campaignPresets) as [CampaignPresetKey, string][]
).forEach(([key, presetCampaign]) => {
  const contentId = key === "pinned" ? "pinned01" : "post01";
  console.log(`${key}: ${buildTrackedStartUrl(presetCampaign, contentId)}`);
});
console.log("");
console.log("Example");
console.log("npm run x:links -- --preset phone --content post03");
