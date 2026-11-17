import { Application } from "../models/application.model.js";

export async function createApplication(req, res) {
    try {
        const { company, role, status, link, notes, location, salary } = req.body || {};
        const ownerId = req.userId;

        if (!company || !role || !status || !link || !notes || !location) {
            return res.status(400).json({ message: 'Please fill out all fields' });
        };

        const newApplication = await Application.create({
            user: ownerId,
            company,
            role,
            status,
            link,
            notes,
            location,
            salary

        });

        return res.status(201).json({
            message: 'Application saved successfully!',
            user: newApplication.user,
            company: newApplication.company,
            role: newApplication.role,
            status: newApplication.status,
            salary: newApplication.salary
        });

    } catch (error) {
        console.error(error);

        if (error.name === 'ValidationError') {
            const errorMessage = Object.values(error.errors).map((err) => { return err.message })
            return res.status(400).json({ errors: errorMessage })
        }

        return res.status(500).json({ message: 'Internal Server Error' });
    }


}

export async function getApplications(req, res) {
    try {
        const user = req.userId;

        const applications = await Application.find({ user }).sort({ createdAt: -1 })

        return res.status(200).json({ applications })
    } catch (error) {
        console.error(error)
        return res.status(500).json({ message: "Failed to fetch applications" });
    }

}


export async function getApplicationById(req, res) {
    try {
        const applicationId = req.params.id;
        const application = await Application.findOne({ _id: applicationId, user: req.userId });

        if (!application) {
            return res.status(404).json({ message: "Application not found or you do not have permission to view it." })
        }

        return res.status(200).json({ application });
    } catch (error) {
        console.error(error);
        if (error.name === 'CastError') {
            return res.status(404).json({ message: "not found" })
        }
        return res.status(500).json({ message: "internal server error" });
    }
}

export async function updateApplication(req, res) {
    try {
        const applicationId = req.params.id;
        const { company, role, status, appliedDate, link, notes, location, salary } = req.body;

        const updatedPayload = {
            company, role, status, appliedDate, link, notes, location,salary
        }

        const application = await Application.findOneAndUpdate(
            { _id: applicationId, user: req.userId },
            updatedPayload,
            { returnDocument: 'after' }
        );

        if (!application) {
            return res.status(404).json({ message: "not found" });
        }

        return res.status(200).json({
            application,
        })
    } catch (error) {
        console.error(error);
        if (error.name === 'CastError') {
            return res.status(404).json({ message: "not found" })
        }
        return res.status(500).json({ message: "internal server error" });
    }
}


export async function deleteApplication(req, res) {
    try {
        const applicationId = req.params.id;

        const application = await Application.findOneAndDelete({ _id: applicationId, user: req.userId });

        if (!application) {
            return res.status(404).json({ message: 'Application not found' });
        }

        return res.status(200).json({
            message: 'Application deleted successfully.'
        })
    } catch (error) {
        console.error(error);
        if (error.name === 'CastError') {
            return res.status(404).json({ message: "not found" })
        }

        return res.status(500).json({ message: "internal server error" });
    }
}