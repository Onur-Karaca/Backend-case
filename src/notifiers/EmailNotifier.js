class EmailNotifier {
    notify(task) {
        console.log(`Email gonderildi: ${task.title}`)
    }
}
export default EmailNotifier;