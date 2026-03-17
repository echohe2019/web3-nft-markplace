import { create } from "ipfs-http-client";

// 连接到本地 IPFS Desktop 节点
const ipfs = create({
  host: "localhost",
  port: 5001,
  protocol: "http",
});

// 上传文件到 IPFS
export const uploadFileToIPFS = async (file) => {
  try {
    const added = await ipfs.add(file);
    const url = `http://localhost:8080/ipfs/${added.path}`;
    return {
      cid: added.path,
      url,
    };
  } catch (error) {
    console.error("Error uploading file to IPFS:", error);
    throw error;
  }
};

// 上传 JSON 数据到 IPFS
export const uploadJSONToIPFS = async (data) => {
  try {
    const added = await ipfs.add(JSON.stringify(data));
    const url = `http://localhost:8080/ipfs/${added.path}`;
    return {
      cid: added.path,
      url,
    };
  } catch (error) {
    console.error("Error uploading JSON to IPFS:", error);
    throw error;
  }
};

// 从 IPFS 获取数据
export const getFromIPFS = async (cid) => {
  try {
    const stream = await ipfs.cat(cid);
    let data = "";
    for await (const chunk of stream) {
      data += chunk.toString();
    }
    return data;
  } catch (error) {
    console.error("Error getting data from IPFS:", error);
    throw error;
  }
};

export default ipfs;
