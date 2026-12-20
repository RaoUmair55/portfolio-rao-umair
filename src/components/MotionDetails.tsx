import { Brain, Database, ShieldCheck, Scan, Layers, Radar, Cpu, Network, FileSearch, AudioLines, Binary, BookOpen, Braces } from 'lucide-react'
import { SiPytorch, SiReact, SiPython, SiFlask, SiNvidia, SiKaggle, SiNodedotjs, SiExpress, SiMongodb, SiJsonwebtokens, SiFastapi, SiLinux, SiStreamlit, SiTensorflow, SiOpencv, SiJavascript, SiMysql, SiDjango, SiKalilinux, SiBurpsuite, SiMetasploit, SiCplusplus, SiHuggingface, SiYolo, SiOpenjdk } from 'react-icons/si'

const icons = {
  PyTorch:SiPytorch,React:SiReact,Python:SiPython,Flask:SiFlask,CUDA:SiNvidia,Kaggle:SiKaggle,
  'Node.js':SiNodedotjs,Express:SiExpress,MongoDB:SiMongodb,JWT:SiJsonwebtokens,FastAPI:SiFastapi,
  Linux:SiLinux,Streamlit:SiStreamlit,TensorFlow:SiTensorflow,OpenCV:SiOpencv,JavaScript:SiJavascript,
  MySQL:SiMysql,Django:SiDjango,'Kali Linux':SiKalilinux,'Burp Suite':SiBurpsuite,Metasploit:SiMetasploit,
  'C++':SiCplusplus,Transformers:SiHuggingface,YOLOv8:SiYolo,Java:SiOpenjdk,
  'Computer Vision':Scan,DINOv2:Scan,SPAI:Binary,'LCM-LoRA':Layers,ChromaDB:Database,Groq:Cpu,
  RAG:BookOpen,Wazuh:ShieldCheck,Nmap:Radar,SIEM:Network,'Log Analysis':FileSearch,'TF-IDF':Binary,
  'Machine Learning':Brain,'Deep Learning':Network,LSTM:AudioLines,NLP:BookOpen,SQL:Database,'x86 Assembly':Cpu,
}
const colors:Record<string,string>={PyTorch:'#ff6344',Python:'#579ce6',React:'#28bada',MongoDB:'#45b563',JavaScript:'#ebc637',CUDA:'#89bd33',TensorFlow:'#ff9127',Streamlit:'#ff5757','Node.js':'#64b85a',Kaggle:'#38b8fd',Transformers:'#e9aa31',OpenCV:'#9776ef',FastAPI:'#1db598'}
export function Tech({name}:{name:string}){
  const Icon=icons[name as keyof typeof icons]??Braces
  return <li><Icon size={15} color={colors[name]??'currentColor'} aria-hidden="true"/>{name}</li>
}

