const { PrismaClient } = require('@prisma/client')
const prisma = new PrismaClient()

async function getAllFolders(req, res) {
    const folders = await prisma.folder.findMany({
        where: { userId: req.user.id }
    })
    res.render('folders', {
        title: 'Folders',
        folders
    })
}

function newFolderForm(req, res) {
    res.render('newFolder', {
        title: 'Create New Folder'
    })
}

async function createFolder(req, res) {
    await prisma.folder.create({
        data: {
            name: req.body.name,
            userId: req.user.id
        }
    })

    res.redirect('/folders')

}

async function getFolder(req, res) {
    const folder = await prisma.folder.findUnique({
        where: {
            id: Number(req.params.id)
        },
        include: { files: true }
    })

    res.render('folderDetails', {
        title: folder.name,
        folder
    })
}

async function uploadFileToFolder(req, res) {
    const file = req.file
    console.log("Cloudinary File Object FULL:", JSON.stringify(file, null, 2));


    await prisma.file.create({
        data: {
            filename: req.body.filename || file.originalname,
            url: file.path,
            publicId: file.filename,
            mimetype: file.mimetype,
            size: file.size,
            userId: req.user.id,
            folderId: Number(req.params.id)
        }
    });

    res.redirect(`/folders/${req.params.id}`);
};


async function editFolder(req, res) {
    await prisma.folder.update({
        where: { id: Number(req.params.id) },
        data: { name: req.body.name }
    });

    res.redirect("/folders");
}

async function deleteFolder(req, res) {
    await prisma.folder.delete({
        where: { id: Number(req.params.id) }
    });

    res.redirect("/folders");
};

module.exports = {
    getAllFolders,
    newFolderForm,
    createFolder,
    getFolder,
    uploadFileToFolder,
    editFolder,
    deleteFolder
}