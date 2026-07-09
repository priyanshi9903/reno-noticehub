import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export default async function handler(req, res) {
  if (req.method === "GET") {
    const notices = await prisma.$queryRaw`
  SELECT *
  FROM Notice
  ORDER BY
    CASE
      WHEN priority = 'URGENT' THEN 0
      WHEN priority = 'NORMAL' THEN 1
    END,
    publishDate DESC;
`;
    return res.status(200).json(notices);
  }

  if (req.method === "POST") {
    const { title, description, category, priority, publishDate } = req.body;


    if (!title || title.trim() === "") {
  return res.status(400).json({
    error: "Title is required",
  });
}

if (!description || description.trim() === "") {
  return res.status(400).json({
    error: "Description is required",
  });
}

if (!publishDate || isNaN(new Date(publishDate).getTime())) {
  return res.status(400).json({
    error: "Valid publish date is required",
  });
}

const notice = await prisma.notice.create({
  data: {
    title,
    body: description,
    category,
    priority,
    publishDate: new Date(publishDate),
  },
});

    return res.status(201).json(notice);
  }

  if (req.method === "PUT") {
  const { id, title, description, category, priority, publishDate } = req.body;

  if (!title || title.trim() === "") {
  return res.status(400).json({
    error: "Title is required",
  });
}

if (!description || description.trim() === "") {
  return res.status(400).json({
    error: "Description is required",
  });
}

if (!publishDate || isNaN(new Date(publishDate).getTime())) {
  return res.status(400).json({
    error: "Valid publish date is required",
  });
}

  const notice = await prisma.notice.update({
    where: {
      id,
    },
    data: {
      title,
      body: description,
      category,
      priority,
      publishDate: new Date(publishDate),
    },
  });

  return res.status(200).json(notice);
}

if (req.method === "DELETE") {
  const { id } = req.body;

  await prisma.notice.delete({
    where: {
      id,
    },
  });

  return res.status(200).json({
    message: "Notice deleted",
  });
}

  res.status(405).json({ message: "Method Not Allowed" });
}