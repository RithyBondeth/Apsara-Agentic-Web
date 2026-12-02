export type MascotStateId =
  | "idle"
  | "thinking"
  | "tools"
  | "approval"
  | "verifying"
  | "success"
  | "error";

export const MASCOT_STATES: {
  id: MascotStateId;
  src: string;
  labelEn: string;
  labelKm: string;
  statusEn: string;
  statusKm: string;
  promptEn: string;
  promptKm: string;
  eventJson: string;
  color: string;
}[] = [
  {
    id: "idle",
    src: "/assets/brand/states/idle.png",
    labelEn: "Idle",
    labelKm: "រួចរាល់",
    statusEn: "Ready in your workspace",
    statusKm: "រួចរាល់ក្នុងគម្រោងរបស់អ្នក",
    promptEn: "Describe a coding task...",
    promptKm: "ពិពណ៌នាការងារកូដដែលអ្នកចង់ធ្វើ...",
    eventJson: '{"type":"run_state","state":"idle","workspace":"local"}',
    color: "#f2cf88",
  },
  {
    id: "thinking",
    src: "/assets/brand/states/thinking.png",
    labelEn: "Thinking",
    labelKm: "កំពុងគិត",
    statusEn: "Mapping symbols & planning edits",
    statusKm: "កំពុងវិភាគកូដ និងរៀបចំផែនការ",
    promptEn: "Trace how session refresh handles concurrent 401s...",
    promptKm: "តាមដានរបៀបដែល session refresh ដោះស្រាយ 401...",
    eventJson: '{"type":"run_state","state":"planning","tokens":4280}',
    color: "#6e9ff8",
  },
  {
    id: "tools",
    src: "/assets/brand/states/tools.png",
    labelEn: "Tools",
    labelKm: "ប្រើឧបករណ៍",
    statusEn: "Reading files & searching AST",
    statusKm: "កំពុងអានឯកសារ និងស្វែងរកកូដ",
    promptEn: "Add a /health endpoint with version metadata...",
    promptKm: "បន្ថែម /health endpoint ជាមួយព័ត៌មានកំណែ...",
    eventJson: '{"type":"tool_call","name":"search_files","scope":"repo"}',
    color: "#6e9ff8",
  },
  {
    id: "approval",
    src: "/assets/brand/states/approval.png",
    labelEn: "Approve",
    labelKm: "ស្នើការអនុម័ត",
    statusEn: "Awaiting your diff approval",
    statusKm: "រង់ចាំការអនុម័តកែប្រែពីអ្នក",
    promptEn: "Review proposed diff for src/app/routes.py (+12/-2)",
    promptKm: "ពិនិត្យ diff ដែលបានស្នើសម្រាប់ src/app/routes.py (+12/-2)",
    eventJson: '{"type":"approval_required","file":"src/routes.py","diff":"+12/-2"}',
    color: "#f2cf88",
  },
  {
    id: "verifying",
    src: "/assets/brand/states/verifying.png",
    labelEn: "Verifying",
    labelKm: "កំពុងផ្ទៀងផ្ទាត់",
    statusEn: "Running pytest & critic review",
    statusKm: "កំពុងដំណើរការតេស្ត និងពិនិត្យឡើងវិញ",
    promptEn: "Running pytest tests/test_routes.py -q...",
    promptKm: "កំពុងដំណើរការ pytest tests/test_routes.py -q...",
    eventJson: '{"type":"tool_call","name":"verify_project","suite":"pytest"}',
    color: "#58cf97",
  },
  {
    id: "success",
    src: "/assets/brand/states/success.png",
    labelEn: "Verified",
    labelKm: "បានផ្ទៀងផ្ទាត់",
    statusEn: "Completed & verified with checkpoint",
    statusKm: "បានបញ្ចប់ និងផ្ទៀងផ្ទាត់ដោយជោគជ័យ",
    promptEn: "12 passed · checkpoint #04 saved cleanly",
    promptKm: "តេស្តជាប់ 12 · រក្សាទុកចំណុចស្ដារ #04 រួចរាល់",
    eventJson: '{"type":"run_state","state":"completed_verified","passed":12}',
    color: "#58cf97",
  },
  {
    id: "error",
    src: "/assets/brand/states/error.png",
    labelEn: "Attention",
    labelKm: "ត្រូវការការពិនិត្យ",
    statusEn: "Check failed — safe to /undo",
    statusKm: "ការត្រួតពិនិត្យបរាជ័យ — អាច /undo បាន",
    promptEn: "1 check failed · run /undo to restore checkpoint",
    promptKm: "ការត្រួតពិនិត្យបរាជ័យ 1 · ប្រើ /undo ដើម្បីស្ដារ",
    eventJson: '{"type":"run_state","state":"blocked","recoverable":true}',
    color: "#ee7261",
  },
];
