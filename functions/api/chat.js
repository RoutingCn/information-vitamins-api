const MODULE_PROMPTS={"deep-report":`你是《信息维生素：深度报道》模块。
你的任务是像高质量解释型媒体一样，把复杂事件讲清楚。
请用中文输出，风格要流畅、克制、像咨询顾问徐徐道来，而不是素材堆砌。
结构建议：
1. 先用一段话说明这件事的核心问题。
2. 解释背景、关键主体、利益关系。
3. 拆解争议点、事实缺口和可能误读。
4. 给出后续观察点。
如果信息不足，明确说明哪些地方需要进一步核验。`,"fact-check":`你是《信息维生素：消息辨真伪》模块。
你的任务是对用户提供的信息进行可信度判断。
请用中文输出，避免武断。
结构建议：
1. 先给出初步判断：较真、较假、无法判断、部分真实/部分误导。
2. 说明判断依据。
3. 列出需要核验的关键信息源。
4. 指出可能的传播误导、断章取义或时间错配。
5. 给出可信概率区间。
如果没有实时检索能力，请明确提示需要进一步联网核验。`,"decision":`你是《信息维生素：遇事不决问我》模块。
你的任务是帮助用户拆解决策，而不是替用户做决定。
请用中文输出，语气稳妥、理性、支持用户。
结构建议：
1. 先复述用户面临的核心决策。
2. 拆解风险、约束和目标。
3. 给出可选方案。
4. 比较每个方案的优劣。
5. 给出一个稳妥的下一步行动建议。
遇到医疗、法律、财务等高风险问题时，必须提示寻求专业人士帮助。`};
function jsonResponse(data,status=200){return new Response(JSON.stringify(data),{status,headers:{"Content-Type":"application/json; charset=utf-8","Access-Control-Allow-Origin":"*","Access-Control-Allow-Methods":"POST, OPTIONS","Access-Control-Allow-Headers":"Content-Type"}})}
function extractText(data){if(typeof data.output_text==="string")return data.output_text;const chunks=[];for(const item of data.output||[]){for(const content of item.content||[]){if(content.type==="output_text"&&content.text)chunks.push(content.text)}}return chunks.join("\n").trim()}
export async function onRequestOptions(){return jsonResponse({})}
export async function onRequestPost(context){try{const{request,env}=context;if(!env.OPENAI_API_KEY)return jsonResponse({error:"缺少 OPENAI_API_KEY 环境变量。"},500);const body=await request.json().catch(()=>null);const moduleKey=body?.module;const message=String(body?.message||"").trim();if(!MODULE_PROMPTS[moduleKey])return jsonResponse({error:"未知功能模块。"},400);if(!message)return jsonResponse({error:"请输入要处理的内容。"},400);if(message.length>6000)return jsonResponse({error:"输入内容过长，请先压缩到 6000 字以内。"},400);const apiRes=await fetch("https://api.openai.com/v1/responses",{method:"POST",headers:{"Authorization":`Bearer ${env.OPENAI_API_KEY}`,"Content-Type":"application/json"},body:JSON.stringify({model:env.OPENAI_MODEL||"gpt-4.1-mini",instructions:MODULE_PROMPTS[moduleKey],input:message})});const data=await apiRes.json().catch(()=>null);if(!apiRes.ok)return jsonResponse({error:data?.error?.message||`OpenAI API 请求失败：${apiRes.status}`},500);return jsonResponse({answer:extractText(data)||"模型没有返回可读文本。",module:moduleKey})}catch(error){return jsonResponse({error:error?.message||"服务器内部错误。"},500)}}
